import { Request, Response } from 'express';
import mongoose from 'mongoose';
import JoinRequest, { ensureJoinRequestIndexes } from '../models/JoinRequest';
import MediaAsset from '../models/MediaAsset';
import SiteData from '../models/SiteData';
import { sendJoinConfirmationEmail } from '../utils/email';
import { sanitizeFilename } from '../utils/fileSignatures';

const FIXED_RECRUITMENT_FEE = 650;
const RECRUITMENT_QUERY_TIMEOUT_MS = 4000;

export class RecruitmentStatusError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 503) {
    super(message);
    this.name = 'RecruitmentStatusError';
    this.statusCode = statusCode;
  }
}

async function querySiteDataWithTimeout(key: string, timeoutMs: number) {
  const query = SiteData.findOne({ key }) as {
    maxTimeMS?: (ms: number) => unknown;
    lean: () => Promise<{ value?: unknown } | null>;
  };
  if (typeof query?.maxTimeMS === 'function') {
    query.maxTimeMS(timeoutMs);
  }
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      query.lean(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new RecruitmentStatusError('Timed out while verifying recruitment status.', 503));
        }, timeoutMs);
        if (typeof timer.unref === 'function') timer.unref();
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
const inFlightJoinEmails = new Set<string>();

function isDuplicateKeyError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const candidate = err as { code?: unknown; cause?: { code?: unknown }; err?: { code?: unknown } };
  const code = candidate.code ?? candidate.cause?.code ?? candidate.err?.code;
  return code === 11000 || code === 11001;
}

export function detectResumeContentType(buffer: Buffer, fileName: string): string | null {
  if (!buffer || buffer.length < 4) return null;
  const lowerName = (fileName || '').toLowerCase();

  // PDF magic bytes: %PDF-
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    if (!lowerName || lowerName.endsWith('.pdf')) return 'application/pdf';
    return null;
  }

  // DOCX (ZIP/OOXML) magic bytes: PK\x03\x04 + OOXML structural markers ([Content_Types].xml or word/)
  if (buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04) {
    if (
      lowerName.endsWith('.docx') &&
      (buffer.includes(Buffer.from('[Content_Types].xml')) || buffer.includes(Buffer.from('word/')))
    ) {
      return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    }
    return null;
  }

  // Legacy DOC (OLE2 Compound File) magic bytes: D0 CF 11 E0 A1 B1 1A E1
  if (
    buffer.length >= 8 &&
    buffer[0] === 0xd0 &&
    buffer[1] === 0xcf &&
    buffer[2] === 0x11 &&
    buffer[3] === 0xe0 &&
    buffer[4] === 0xa1 &&
    buffer[5] === 0xb1 &&
    buffer[6] === 0x1a &&
    buffer[7] === 0xe1
  ) {
    if (lowerName.endsWith('.doc')) {
      return 'application/msword';
    }
    return null;
  }

  return null;
}

function asTrimmedString(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

export const VALID_RECRUITMENT_TEAMS = [
  'Technical',
  'Research and Development',
  'Management',
  'Design & Media',
  'Logistics',
] as const;

export function normalizeRecruitmentTeam(raw: string): string | null {
  const clean = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!clean) return null;
  if (clean === 'admin') return '__ADMIN__';
  if (
    /^technical\s*[-–—]?\s*(research\s*(and|&)\s*development|r\s*&\s*d)$/.test(clean) ||
    clean === 'research and development' ||
    clean === 'research & development' ||
    clean === 'r&d'
  ) {
    return 'Research and Development';
  }
  if (
    clean === 'design & media' ||
    clean === 'design and media' ||
    clean === 'design' ||
    clean === 'media'
  ) {
    return 'Design & Media';
  }
  if (clean === 'technical' || clean === 'tech') {
    return 'Technical';
  }
  if (clean === 'management' || clean === 'mgmt') {
    return 'Management';
  }
  if (clean === 'logistics' || clean === 'logistic') {
    return 'Logistics';
  }
  return null;
}

export function parseRequestedTeams(teamsInput: unknown, teamInput: unknown): string[] {
  const rawSource = teamsInput !== undefined && teamsInput !== null && teamsInput !== ''
    ? teamsInput
    : teamInput;

  const collected: string[] = [];

  const pushFromValue = (val: unknown) => {
    if (Array.isArray(val)) {
      for (const item of val) {
        pushFromValue(item);
      }
      return;
    }
    if (typeof val !== 'string') return;
    const trimmed = val.trim();
    if (!trimmed) return;
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          pushFromValue(parsed);
          return;
        }
      } catch {
        // Fall through to comma split
      }
    }
    for (const part of trimmed.split(',')) {
      const cleanPart = part.trim();
      if (cleanPart) collected.push(cleanPart);
    }
  };

  pushFromValue(rawSource);
  return collected;
}

/**
 * Check recruitment status from database. Defaults to open (true) with ₹650 fee ONLY when the DB is healthy and unconfigured;
 * fails closed with RecruitmentStatusError (503) when database access is unavailable or times out.
 */
export async function checkRecruitmentStatus(
  timeoutMs = RECRUITMENT_QUERY_TIMEOUT_MS
): Promise<{ isOpen: boolean; fee: number }> {
  if (mongoose.connection.readyState !== 1) {
    throw new RecruitmentStatusError('Database is currently disconnected. Unable to verify recruitment status.', 503);
  }

  try {
    const doc = await querySiteDataWithTimeout('recruitment_status', timeoutMs);
    if (doc?.value && typeof doc.value === 'object' && typeof (doc.value as { isOpen?: unknown }).isOpen === 'boolean') {
      return {
        isOpen: (doc.value as { isOpen: boolean }).isOpen,
        fee: FIXED_RECRUITMENT_FEE,
      };
    }

    const legacyDoc = await querySiteDataWithTimeout('recruitment', timeoutMs);
    if (
      legacyDoc?.value &&
      typeof legacyDoc.value === 'object' &&
      typeof (legacyDoc.value as { isOpen?: unknown }).isOpen === 'boolean'
    ) {
      return {
        isOpen: (legacyDoc.value as { isOpen: boolean }).isOpen,
        fee: FIXED_RECRUITMENT_FEE,
      };
    }

    // DB is healthy and reachable, but recruitment setting has not been configured yet
    return { isOpen: true, fee: FIXED_RECRUITMENT_FEE };
  } catch (err) {
    if (err instanceof RecruitmentStatusError) throw err;
    throw new RecruitmentStatusError('Failed to retrieve recruitment status from database.', 503);
  }
}

/**
 * GET /api/join-requests/status
 * Public endpoint to fetch current recruitment status & fee
 */
export async function getRecruitmentStatus(_req: Request, res: Response): Promise<void> {
  try {
    const status = await checkRecruitmentStatus();
    res.json(status);
  } catch (error) {
    const statusCode = error instanceof RecruitmentStatusError ? error.statusCode : 503;
    console.error('Error getting recruitment status:', error);
    res.status(statusCode).json({
      error: 'Recruitment status unavailable',
      message: error instanceof Error ? error.message : 'Unable to determine recruitment status.',
    });
  }
}

/**
 * PUT /api/join-requests/status
 * Protected endpoint to toggle recruitment open/close
 */
export async function toggleRecruitmentStatus(req: Request, res: Response): Promise<void> {
  try {
    const { isOpen } = req.body;
    if (typeof isOpen !== 'boolean') {
      res.status(400).json({ message: 'The field "isOpen" (boolean) is required.' });
      return;
    }

    const payload = { isOpen, fee: FIXED_RECRUITMENT_FEE, updatedAt: new Date() };

    await Promise.all([
      SiteData.findOneAndUpdate(
        { key: 'recruitment_status' },
        { $set: { value: payload } },
        { upsert: true, returnDocument: 'after', runValidators: true }
      ),
      SiteData.findOneAndUpdate(
        { key: 'recruitment' },
        { $set: { value: payload } },
        { upsert: true, returnDocument: 'after', runValidators: true }
      ),
    ]);

    res.json({
      message: `Recruitment ${isOpen ? 'opened' : 'closed'} successfully.`,
      status: payload,
    });
  } catch (error) {
    console.error('Error toggling recruitment status:', error);
    res.status(500).json({ message: 'Server error updating recruitment status.' });
  }
}

/**
 * POST /api/join-requests
 * Public endpoint to submit a Join TRS application
 */
export async function submitJoinRequest(req: Request, res: Response): Promise<void> {
  try {
    // 1. Verify recruitment status
    const status = await checkRecruitmentStatus();
    if (!status.isOpen) {
      res.status(403).json({
        message: 'Recruitment is currently closed. Applications are not being accepted at this time.',
      });
      return;
    }

    const {
      name,
      registerNumber,
      regNo,
      registerNo,
      email,
      phone,
      year,
      branch,
      team,
      teams,
      skills,
      interestReason,
      reason,
      linkedinUrl,
      githubUrl,
    } = req.body;
    const scalarFields: Array<[string, unknown]> = [
      ['name', name],
      ['registerNumber', registerNumber ?? regNo ?? registerNo],
      ['email', email],
      ['phone', phone],
      ['year', year],
      ['branch', branch],
      ['skills', skills],
      ['interestReason', interestReason],
      ['reason', reason],
      ['linkedinUrl', linkedinUrl],
      ['githubUrl', githubUrl],
      ['resumeName', req.body.resumeName],
      ['resumeDataUrl', req.body.resumeDataUrl],
      ['resumeBase64', req.body.resumeBase64],
    ];
    for (const [fieldName, fieldVal] of scalarFields) {
      if (fieldVal !== undefined && fieldVal !== null && typeof fieldVal !== 'string') {
        res.status(400).json({ message: `Invalid value for "${fieldName}": expected a string.` });
        return;
      }
    }
    if (
      teams !== undefined &&
      teams !== null &&
      typeof teams !== 'string' &&
      !(Array.isArray(teams) && teams.every((item) => typeof item === 'string'))
    ) {
      res.status(400).json({ message: 'Invalid value for "teams": expected a string or array of strings.' });
      return;
    }
    if (team !== undefined && team !== null && typeof team !== 'string') {
      res.status(400).json({ message: 'Invalid value for "team": expected a string.' });
      return;
    }

    const cleanName = asTrimmedString(name);
    const finalRegisterNumber = asTrimmedString(registerNumber ?? regNo ?? registerNo);
    const cleanEmail = asTrimmedString(email);
    const cleanPhone = asTrimmedString(phone);
    const cleanYear = asTrimmedString(year);
    const cleanBranch = asTrimmedString(branch);
    const cleanSkills = asTrimmedString(skills);
    const finalReason = asTrimmedString(interestReason) || asTrimmedString(reason);

    // 2. Validate mandatory fields & schema length bounds
    if (!cleanName) {
      res.status(400).json({ message: 'Full Name is required.' });
      return;
    }
    if (cleanName.length > 120) {
      res.status(400).json({ message: 'Full Name must be 120 characters or fewer.' });
      return;
    }
    if (!finalRegisterNumber) {
      res.status(400).json({ message: 'Register Number is required.' });
      return;
    }
    if (finalRegisterNumber.length > 50) {
      res.status(400).json({ message: 'Register Number must be 50 characters or fewer.' });
      return;
    }
    if (!cleanEmail) {
      res.status(400).json({ message: 'Email address is required.' });
      return;
    }
    if (cleanEmail.length > 150) {
      res.status(400).json({ message: 'Email address must be 150 characters or fewer.' });
      return;
    }
    if (!cleanPhone) {
      res.status(400).json({ message: 'Phone Number is required.' });
      return;
    }
    if (cleanPhone.length > 25) {
      res.status(400).json({ message: 'Phone Number must be 25 characters or fewer.' });
      return;
    }
    if (!cleanYear) {
      res.status(400).json({ message: 'Year of Study is required.' });
      return;
    }
    if (!cleanBranch) {
      res.status(400).json({ message: 'Branch / Department is required.' });
      return;
    }
    if (cleanBranch.length > 120) {
      res.status(400).json({ message: 'Branch / Department must be 120 characters or fewer.' });
      return;
    }
    const rawTeams = parseRequestedTeams(teams, team);
    if (rawTeams.length === 0) {
      res.status(400).json({ message: 'Please select at least one preferred team.' });
      return;
    }

    const normalizedTeams: string[] = [];
    for (const rawTeam of rawTeams) {
      const normalized = normalizeRecruitmentTeam(rawTeam);
      if (normalized === '__ADMIN__') {
        res.status(400).json({
          message: `The Admin team is not open for public recruitment. Please select from: ${VALID_RECRUITMENT_TEAMS.join(', ')}.`,
        });
        return;
      }
      if (!normalized || !(VALID_RECRUITMENT_TEAMS as readonly string[]).includes(normalized)) {
        res.status(400).json({
          message: `Selected team(s) must be from the recruitment teams: ${VALID_RECRUITMENT_TEAMS.join(', ')}`,
        });
        return;
      }
      if (!normalizedTeams.includes(normalized)) {
        normalizedTeams.push(normalized);
      }
    }

    const normalizedTeamSummary = normalizedTeams.join(', ');

    if (!cleanSkills) {
      res.status(400).json({ message: 'Skills & Capabilities are required.' });
      return;
    }
    if (cleanSkills.length > 1000) {
      res.status(400).json({ message: 'Skills & Capabilities must be 1000 characters or fewer.' });
      return;
    }
    if (!finalReason) {
      res.status(400).json({ message: 'Explanation of your interest in the selected team is required.' });
      return;
    }
    if (finalReason.length > 3000) {
      res.status(400).json({ message: 'Statement of interest must be 3000 characters or fewer.' });
      return;
    }

    // 3. Format validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      res.status(400).json({ message: 'Invalid email address format.' });
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      res.status(400).json({ message: 'Please provide a valid 10-digit phone number.' });
      return;
    }

    // Optional LinkedIn URL Validation (strict hostname check)
    let cleanLinkedIn = asTrimmedString(linkedinUrl);
    if (cleanLinkedIn) {
      const urlToTest = /^https?:\/\//i.test(cleanLinkedIn) ? cleanLinkedIn : `https://${cleanLinkedIn}`;
      try {
        const parsed = new URL(urlToTest);
        const host = parsed.hostname.toLowerCase();
        if (
          (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
          (host !== 'linkedin.com' && !host.endsWith('.linkedin.com'))
        ) {
          res.status(400).json({ message: 'Please provide a valid LinkedIn profile URL (e.g. https://www.linkedin.com/in/username).' });
          return;
        }
        cleanLinkedIn = parsed.toString();
      } catch {
        res.status(400).json({ message: 'Please provide a valid LinkedIn profile URL.' });
        return;
      }
    }

    // Optional GitHub URL Validation (strict hostname check)
    let cleanGitHub = asTrimmedString(githubUrl);
    if (cleanGitHub) {
      const urlToTest = /^https?:\/\//i.test(cleanGitHub) ? cleanGitHub : `https://${cleanGitHub}`;
      try {
        const parsed = new URL(urlToTest);
        const host = parsed.hostname.toLowerCase();
        if (
          (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
          (host !== 'github.com' && host !== 'www.github.com')
        ) {
          res.status(400).json({ message: 'Please provide a valid GitHub profile URL (e.g. https://github.com/username).' });
          return;
        }
        cleanGitHub = parsed.toString();
      } catch {
        res.status(400).json({ message: 'Please provide a valid GitHub profile URL.' });
        return;
      }
    }

    // 4. Validate resume payload BEFORE checking DB / saving assets
    let pendingResume: { originalName: string; contentType: string; buffer: Buffer } | null = null;
    const requestedResumeName = asTrimmedString(req.body.resumeName);

    if (req.file) {
      const allowedExt = /\.(pdf|doc|docx)$/i;
      if (!allowedExt.test(req.file.originalname)) {
        res.status(400).json({ message: 'Invalid resume file type. Only PDF, DOC, and DOCX files are allowed.' });
        return;
      }

      if (req.file.size > 10 * 1024 * 1024) {
        res.status(400).json({ message: 'Resume file must be under 10MB.' });
        return;
      }

      const detectedMime = detectResumeContentType(req.file.buffer, req.file.originalname);
      if (!detectedMime) {
        res.status(400).json({ message: 'Invalid or corrupted resume file. Only genuine PDF, DOC, and DOCX files are allowed.' });
        return;
      }

      pendingResume = {
        originalName: sanitizeFilename(req.file.originalname, 'resume.pdf'),
        contentType: detectedMime,
        buffer: req.file.buffer,
      };
    } else if (req.body.resumeDataUrl || req.body.resumeBase64) {
      const rawStr = typeof req.body.resumeDataUrl === 'string'
        ? req.body.resumeDataUrl
        : typeof req.body.resumeBase64 === 'string'
        ? req.body.resumeBase64
        : '';

      if (rawStr.length > 14 * 1024 * 1024) {
        res.status(413).json({ message: 'Resume file must be under 10MB.' });
        return;
      }

      const matches = rawStr.match(/^data:([A-Za-z0-9.+/-]*);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        res.status(400).json({ message: 'Invalid resume payload format.' });
        return;
      }

      const buffer = Buffer.from(matches[2], 'base64');
      if (buffer.length === 0 || buffer.length > 10 * 1024 * 1024) {
        res.status(400).json({ message: 'Resume file must be under 10MB.' });
        return;
      }

      const safeFileName = sanitizeFilename(
        requestedResumeName && /\.(pdf|doc|docx)$/i.test(requestedResumeName)
          ? requestedResumeName
          : 'Resume.pdf',
        'Resume.pdf'
      );
      const detectedMime = detectResumeContentType(buffer, safeFileName);
      if (!detectedMime) {
        res.status(400).json({ message: 'Invalid or corrupted resume file. Only genuine PDF, DOC, and DOCX files are allowed.' });
        return;
      }

      pendingResume = {
        originalName: safeFileName,
        contentType: detectedMime,
        buffer,
      };
    }

    // 5. Serialize concurrent same-email submissions & check duplicates BEFORE persisting MediaAsset
    const normalizedEmail = cleanEmail.toLowerCase();
    if (inFlightJoinEmails.has(normalizedEmail)) {
      res.status(400).json({ message: 'An application with this email has already been submitted.' });
      return;
    }

    inFlightJoinEmails.add(normalizedEmail);
    let savedAssetId: unknown = null;
    let joinRequest;

    try {
      await ensureJoinRequestIndexes().catch((idxErr) => {
        console.warn('[JoinRequest] Deferred index check notice:', idxErr?.message || idxErr);
      });

      const existing = await JoinRequest.findOne({ email: normalizedEmail }).select('_id').lean();
      if (existing) {
        res.status(400).json({ message: 'An application with this email has already been submitted.' });
        return;
      }

      // 6. Persist private MediaAsset (if resume attached) and JoinRequest with rollback on failure
      let resumeUrl = '';
      let resumeName = '';

      if (pendingResume) {
        const asset = new MediaAsset({
          originalName: pendingResume.originalName,
          contentType: pendingResume.contentType,
          size: pendingResume.buffer.length,
          data: pendingResume.buffer,
          isPrivate: true,
        });
        await asset.save();
        savedAssetId = asset._id;
        resumeUrl = `/api/media/${asset._id}`;
        resumeName = pendingResume.originalName;
      }

      joinRequest = new JoinRequest({
        name: cleanName,
        registerNumber: finalRegisterNumber,
        email: normalizedEmail,
        phone: cleanPhone,
        year: cleanYear,
        branch: cleanBranch,
        team: normalizedTeamSummary,
        teams: normalizedTeams,
        skills: cleanSkills,
        interestReason: finalReason,
        reason: finalReason,
        linkedinUrl: cleanLinkedIn,
        githubUrl: cleanGitHub,
        resumeUrl,
        resumeName,
        feeAmount: FIXED_RECRUITMENT_FEE,
      });

      await joinRequest.save();
    } catch (saveErr: unknown) {
      if (savedAssetId) {
        await MediaAsset.findByIdAndDelete(savedAssetId).catch(() => {});
      }
      if (isDuplicateKeyError(saveErr)) {
        res.status(400).json({ message: 'An application with this email has already been submitted.' });
        return;
      }
      throw saveErr;
    } finally {
      inFlightJoinEmails.delete(normalizedEmail);
    }

    // 7. Trigger email send (asynchronous)
    sendJoinConfirmationEmail(cleanEmail, cleanName).catch(err => {
      console.error('Asynchronous email trigger failed:', err);
    });

    res.status(201).json({
      message: 'Application submitted successfully.',
      data: joinRequest,
      fee: FIXED_RECRUITMENT_FEE,
    });
  } catch (error) {
    if (error instanceof RecruitmentStatusError) {
      res.status(error.statusCode).json({
        message: 'Recruitment service is temporarily unavailable. Please try again shortly.',
      });
      return;
    }
    console.error('Error submitting join request:', error);
    res.status(500).json({ message: 'Server error while submitting application.' });
  }
}

/**
 * GET /api/join-requests
 * Protected endpoint to retrieve all join applications
 */
export async function getJoinRequests(req: Request, res: Response): Promise<void> {
  try {
    const requests = await JoinRequest.find().sort({ createdAt: -1 }).lean();
    const formatted = requests.map(r => {
      const teamsList =
        Array.isArray(r.teams) && r.teams.length > 0
          ? r.teams
          : typeof r.team === 'string' && r.team.trim()
          ? r.team.split(',').map(t => t.trim()).filter(Boolean)
          : [];
      return {
        ...r,
        teams: teamsList,
        team: r.team || teamsList.join(', '),
      };
    });
    res.json(formatted);
  } catch (error) {
    console.error('Error fetching join requests:', error);
    res.status(500).json({ message: 'Server error while fetching applications.' });
  }
}
