import { Request, Response } from 'express';
import JoinRequest from '../models/JoinRequest';
import MediaAsset from '../models/MediaAsset';
import SiteData from '../models/SiteData';
import { sendJoinConfirmationEmail } from '../utils/email';

const FIXED_RECRUITMENT_FEE = 650;

/**
 * Check recruitment status from database. Default to open (true) with ₹650 fee.
 */
export async function checkRecruitmentStatus(): Promise<{ isOpen: boolean; fee: number }> {
  try {
    const doc = await SiteData.findOne({ key: 'recruitment_status' }).lean();
    if (!doc || typeof doc.value !== 'object') {
      const legacyDoc = await SiteData.findOne({ key: 'recruitment' }).lean();
      if (legacyDoc && typeof legacyDoc.value === 'object') {
        const legacyVal = legacyDoc.value as { isOpen?: boolean; fee?: number };
        return {
          isOpen: legacyVal.isOpen !== false,
          fee: FIXED_RECRUITMENT_FEE,
        };
      }
      return { isOpen: true, fee: FIXED_RECRUITMENT_FEE };
    }
    const val = doc.value as { isOpen?: boolean; fee?: number };
    return {
      isOpen: val.isOpen !== false,
      fee: FIXED_RECRUITMENT_FEE,
    };
  } catch {
    return { isOpen: true, fee: FIXED_RECRUITMENT_FEE };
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
    console.error('Error getting recruitment status:', error);
    res.status(500).json({ isOpen: true, fee: FIXED_RECRUITMENT_FEE });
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

    let doc = await SiteData.findOne({ key: 'recruitment_status' });
    if (!doc) {
      doc = new SiteData({ key: 'recruitment_status', value: payload });
    } else {
      doc.value = payload;
      doc.markModified('value');
    }
    await doc.save();

    // Also mirror to 'recruitment' key for compatibility
    let legacy = await SiteData.findOne({ key: 'recruitment' });
    if (!legacy) {
      legacy = new SiteData({ key: 'recruitment', value: payload });
    } else {
      legacy.value = payload;
      legacy.markModified('value');
    }
    await legacy.save();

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
      email,
      phone,
      year,
      branch,
      team,
      skills,
      interestReason,
      reason,
      linkedinUrl,
      githubUrl,
    } = req.body;
    const finalReason = (interestReason || reason || '').trim();

    // 2. Validate mandatory fields
    if (!name || !name.trim()) {
      res.status(400).json({ message: 'Full Name is required.' });
      return;
    }
    if (!email || !email.trim()) {
      res.status(400).json({ message: 'Email address is required.' });
      return;
    }
    if (!phone || !phone.trim()) {
      res.status(400).json({ message: 'Phone Number is required.' });
      return;
    }
    if (!year || !year.trim()) {
      res.status(400).json({ message: 'Year of Study is required.' });
      return;
    }
    if (!branch || !branch.trim()) {
      res.status(400).json({ message: 'Branch / Department is required.' });
      return;
    }
    if (!team || !team.trim()) {
      res.status(400).json({ message: 'Team selection is required.' });
      return;
    }

    const teamClean = team.trim();
    if (teamClean.toLowerCase() === 'admin') {
      res.status(400).json({
        message: 'The Admin team is not open for public recruitment. Please select one of the recruitment teams: Technical, Management, Design & Media, or Logistics.',
      });
      return;
    }

    const validRecruitmentTeams = ['Technical', 'Management', 'Design & Media', 'Logistics'];
    let normalizedTeam = teamClean;
    if (
      normalizedTeam.toLowerCase() === 'design & media' ||
      normalizedTeam.toLowerCase() === 'design and media' ||
      normalizedTeam.toLowerCase() === 'design' ||
      normalizedTeam.toLowerCase() === 'media'
    ) {
      normalizedTeam = 'Design & Media';
    } else if (normalizedTeam.toLowerCase() === 'technical' || normalizedTeam.toLowerCase() === 'tech') {
      normalizedTeam = 'Technical';
    } else if (normalizedTeam.toLowerCase() === 'management' || normalizedTeam.toLowerCase() === 'mgmt') {
      normalizedTeam = 'Management';
    } else if (normalizedTeam.toLowerCase() === 'logistics') {
      normalizedTeam = 'Logistics';
    }

    if (!validRecruitmentTeams.includes(normalizedTeam)) {
      res.status(400).json({
        message: `Selected team must be one of the recruitment teams: ${validRecruitmentTeams.join(', ')}`,
      });
      return;
    }

    if (!skills || !skills.trim()) {
      res.status(400).json({ message: 'Skills & Capabilities are required.' });
      return;
    }
    if (!finalReason) {
      res.status(400).json({ message: 'Explanation of your interest in the selected team is required.' });
      return;
    }

    // 3. Format validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      res.status(400).json({ message: 'Invalid email address format.' });
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      res.status(400).json({ message: 'Please provide a valid 10-digit phone number.' });
      return;
    }

    // Optional LinkedIn URL Validation
    let cleanLinkedIn = (linkedinUrl || '').trim();
    if (cleanLinkedIn) {
      const urlToTest = /^https?:\/\//i.test(cleanLinkedIn) ? cleanLinkedIn : `https://${cleanLinkedIn}`;
      try {
        const parsed = new URL(urlToTest);
        if (!parsed.hostname.toLowerCase().includes('linkedin.com')) {
          res.status(400).json({ message: 'Please provide a valid LinkedIn profile URL (e.g. https://www.linkedin.com/in/username).' });
          return;
        }
        cleanLinkedIn = urlToTest;
      } catch {
        res.status(400).json({ message: 'Please provide a valid LinkedIn profile URL.' });
        return;
      }
    }

    // Optional GitHub URL Validation
    let cleanGitHub = (githubUrl || '').trim();
    if (cleanGitHub) {
      const urlToTest = /^https?:\/\//i.test(cleanGitHub) ? cleanGitHub : `https://${cleanGitHub}`;
      try {
        const parsed = new URL(urlToTest);
        if (!parsed.hostname.toLowerCase().includes('github.com')) {
          res.status(400).json({ message: 'Please provide a valid GitHub profile URL (e.g. https://github.com/username).' });
          return;
        }
        cleanGitHub = urlToTest;
      } catch {
        res.status(400).json({ message: 'Please provide a valid GitHub profile URL.' });
        return;
      }
    }

    // 4. Resume handling (Optional)
    let resumeUrl = (req.body.resumeUrl || '').trim();
    let resumeName = (req.body.resumeName || '').trim();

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

      const asset = new MediaAsset({
        originalName: req.file.originalname,
        contentType: req.file.mimetype || 'application/pdf',
        size: req.file.size,
        data: req.file.buffer,
      });
      await asset.save();
      resumeUrl = `/api/media/${asset._id}`;
      resumeName = req.file.originalname;
    } else if (req.body.resumeDataUrl || req.body.resumeBase64) {
      // Decode DataURL / Base64 fallback if provided (strictly allow PDF/DOC/DOCX MIME types)
      const ALLOWED_RESUME_MIMES = new Set([
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ]);
      try {
        const rawStr = String(req.body.resumeDataUrl || req.body.resumeBase64);
        const matches = rawStr.match(/^data:([A-Za-z0-9.+/-]+);base64,(.+)$/);
        let mime = 'application/pdf';
        let buffer: Buffer;

        if (matches && matches.length === 3) {
          mime = matches[1].toLowerCase();
          if (!ALLOWED_RESUME_MIMES.has(mime)) {
            res.status(400).json({ message: 'Invalid resume MIME type. Only PDF, DOC, and DOCX are allowed.' });
            return;
          }
          buffer = Buffer.from(matches[2], 'base64');
        } else {
          buffer = Buffer.from(rawStr, 'base64');
        }

        if (buffer.length > 10 * 1024 * 1024) {
          res.status(400).json({ message: 'Resume file must be under 10MB.' });
          return;
        }

        const asset = new MediaAsset({
          originalName: resumeName || 'Resume.pdf',
          contentType: mime,
          size: buffer.length,
          data: buffer,
        });
        await asset.save();
        resumeUrl = `/api/media/${asset._id}`;
        if (!resumeName) resumeName = 'Resume.pdf';
      } catch (err) {
        console.error('Error saving base64 resume:', err);
      }
    }

    // 5. Check for duplicate application by email
    const existing = await JoinRequest.findOne({ email: email.toLowerCase().trim() }).select('_id').lean();
    if (existing) {
      res.status(400).json({ message: 'An application with this email has already been submitted.' });
      return;
    }

    // 6. Create database entry with fixed ₹650 fee
    const joinRequest = new JoinRequest({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      year: year.trim(),
      branch: branch.trim(),
      team: normalizedTeam,
      skills: skills.trim(),
      interestReason: finalReason,
      reason: finalReason,
      linkedinUrl: cleanLinkedIn,
      githubUrl: cleanGitHub,
      resumeUrl: resumeUrl || '',
      resumeName: resumeName || '',
      feeAmount: FIXED_RECRUITMENT_FEE,
    });

    await joinRequest.save();

    // 7. Trigger email send (asynchronous)
    sendJoinConfirmationEmail(email.trim(), name.trim()).catch(err => {
      console.error('Asynchronous email trigger failed:', err);
    });

    res.status(201).json({
      message: 'Application submitted successfully.',
      data: joinRequest,
      fee: FIXED_RECRUITMENT_FEE,
    });
  } catch (error) {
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
    res.json(requests);
  } catch (error) {
    console.error('Error fetching join requests:', error);
    res.status(500).json({ message: 'Server error while fetching applications.' });
  }
}
