import mongoose, { Schema, model, Document } from 'mongoose';
import MediaAsset from './MediaAsset';

export interface IJoinRequest extends Document {
  name: string;
  registerNumber: string;
  email: string;
  phone: string;
  year: string;
  branch: string;
  team: string;
  teams: string[];
  skills: string;
  interestReason: string;
  reason?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
  resumeName?: string;
  feeAmount: number;
  createdAt: Date;
}

const JoinRequestSchema = new Schema<IJoinRequest>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    registerNumber: { type: String, required: true, trim: true, maxlength: 50 },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true, maxlength: 150 },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    year: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true, maxlength: 120 },
    team: { type: String, required: true, trim: true, maxlength: 300 },
    teams: { type: [String], default: [] },
    skills: { type: String, required: true, trim: true, maxlength: 1000 },
    interestReason: { type: String, required: true, trim: true, maxlength: 3000 },
    reason: { type: String, maxlength: 3000 },
    linkedinUrl: { type: String, trim: true, default: '' },
    githubUrl: { type: String, trim: true, default: '' },
    resumeUrl: { type: String, trim: true, default: '' },
    resumeName: { type: String, trim: true, default: '' },
    feeAmount: { type: Number, default: 650 },
    createdAt: { type: Date, default: Date.now },
  },
  // Reconcile pre-existing duplicate emails and non-unique email indexes before building unique email_1
  { autoIndex: false }
);

JoinRequestSchema.index({ createdAt: -1 });

const JoinRequest = model<IJoinRequest>('JoinRequest', JoinRequestSchema);

function extractMediaId(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const match = /\/api\/media\/([a-f0-9]{24})(?=[^a-f0-9]|$)/i.exec(url);
  return match && mongoose.Types.ObjectId.isValid(match[1]) ? match[1].toLowerCase() : null;
}

let joinIndexPromise: Promise<void> | null = null;
let joinIndexesReady = false;

/**
 * Safely reconcile pre-existing duplicate JoinRequest emails, drop any legacy non-unique email_1 index,
 * and build the unique { email: 1 } index without dropping or recreating the collection.
 */
export async function ensureJoinRequestIndexes(options?: { skipDbCheck?: boolean }): Promise<void> {
  if (joinIndexesReady) return;
  if (mongoose.connection.readyState !== 1 || !JoinRequest.collection) return;
  if (!options?.skipDbCheck && !mongoose.connection.db) return;
  if (joinIndexPromise) return joinIndexPromise;

  joinIndexPromise = (async () => {
    const indexes = await JoinRequest.collection.indexes();
    const emailIdx = indexes.find(
      (idx) => idx?.key && idx.key.email === 1 && Object.keys(idx.key).length === 1
    );

    if (emailIdx?.unique) {
      await JoinRequest.createIndexes();
      joinIndexesReady = true;
      return;
    }

    // Group existing records oldest-first by normalized email so legitimate fields are preserved
    const allDocs = await JoinRequest.find().sort({ createdAt: 1, _id: 1 }).lean();
    const byEmail = new Map<string, typeof allDocs>();
    for (const doc of allDocs) {
      const normalized = typeof doc.email === 'string' ? doc.email.trim().toLowerCase() : '';
      if (!normalized) continue;
      const list = byEmail.get(normalized);
      if (list) list.push(doc);
      else byEmail.set(normalized, [doc]);
    }

    const duplicateIdsToDelete: Array<mongoose.Types.ObjectId | string> = [];
    const candidateResumeAssetIds = new Set<string>();
    const keptResumeAssetIds = new Set<string>();
    let mergedCount = 0;

    for (const [normalizedEmail, group] of byEmail.entries()) {
      const primary = group[0];
      const mergedPatch: Record<string, unknown> = {};
      if (primary.email !== normalizedEmail) {
        mergedPatch.email = normalizedEmail;
      }

      let effectiveResumeUrl = typeof primary.resumeUrl === 'string' ? primary.resumeUrl.trim() : '';
      let effectiveResumeName = typeof primary.resumeName === 'string' ? primary.resumeName.trim() : '';
      let effectiveLinkedIn = typeof primary.linkedinUrl === 'string' ? primary.linkedinUrl.trim() : '';
      let effectiveGitHub = typeof primary.githubUrl === 'string' ? primary.githubUrl.trim() : '';
      let effectiveReason = typeof primary.interestReason === 'string' ? primary.interestReason.trim() : '';
      const mergedTeams = Array.isArray(primary.teams) ? [...primary.teams] : [];

      for (let i = 1; i < group.length; i++) {
        const dup = group[i];
        duplicateIdsToDelete.push(dup._id);
        mergedCount += 1;

        if (!effectiveResumeUrl && typeof dup.resumeUrl === 'string' && dup.resumeUrl.trim()) {
          effectiveResumeUrl = dup.resumeUrl.trim();
          mergedPatch.resumeUrl = effectiveResumeUrl;
          if (!effectiveResumeName && typeof dup.resumeName === 'string' && dup.resumeName.trim()) {
            effectiveResumeName = dup.resumeName.trim();
            mergedPatch.resumeName = effectiveResumeName;
          }
        } else {
          const dupAssetId = extractMediaId(dup.resumeUrl);
          if (dupAssetId) candidateResumeAssetIds.add(dupAssetId);
        }

        if (!effectiveLinkedIn && typeof dup.linkedinUrl === 'string' && dup.linkedinUrl.trim()) {
          effectiveLinkedIn = dup.linkedinUrl.trim();
          mergedPatch.linkedinUrl = effectiveLinkedIn;
        }
        if (!effectiveGitHub && typeof dup.githubUrl === 'string' && dup.githubUrl.trim()) {
          effectiveGitHub = dup.githubUrl.trim();
          mergedPatch.githubUrl = effectiveGitHub;
        }
        if (!effectiveReason && typeof dup.interestReason === 'string' && dup.interestReason.trim()) {
          effectiveReason = dup.interestReason.trim();
          mergedPatch.interestReason = effectiveReason;
          mergedPatch.reason = effectiveReason;
        }
        if (Array.isArray(dup.teams)) {
          for (const t of dup.teams) {
            if (typeof t === 'string' && t.trim() && !mergedTeams.includes(t.trim())) {
              mergedTeams.push(t.trim());
            }
          }
        }
      }

      if (mergedTeams.length > (Array.isArray(primary.teams) ? primary.teams.length : 0)) {
        mergedPatch.teams = mergedTeams;
        mergedPatch.team = mergedTeams.join(', ');
      }

      const keptId = extractMediaId(effectiveResumeUrl);
      if (keptId) keptResumeAssetIds.add(keptId);

      if (Object.keys(mergedPatch).length > 0) {
        await JoinRequest.updateOne({ _id: primary._id }, { $set: mergedPatch });
      }
    }

    if (duplicateIdsToDelete.length > 0) {
      await JoinRequest.deleteMany({ _id: { $in: duplicateIdsToDelete } });
      console.warn(
        `[JoinRequest] Reconciled ${mergedCount} duplicate email submission(s) before creating unique email index.`
      );
    }

    const orphanedResumeIds = Array.from(candidateResumeAssetIds).filter((id) => !keptResumeAssetIds.has(id));
    if (orphanedResumeIds.length > 0) {
      await MediaAsset.deleteMany({
        _id: { $in: orphanedResumeIds.map((id) => new mongoose.Types.ObjectId(id)) },
        isPrivate: true,
      }).catch((err) => console.warn('[JoinRequest] Failed cleaning duplicate resume asset:', err));
    }

    if (emailIdx && !emailIdx.unique && emailIdx.name) {
      await JoinRequest.collection.dropIndex(emailIdx.name);
    }

    await JoinRequest.createIndexes();
    joinIndexesReady = true;
  })().finally(() => {
    joinIndexPromise = null;
  });

  return joinIndexPromise;
}

export function resetJoinRequestIndexStateForTests(): void {
  joinIndexesReady = false;
  joinIndexPromise = null;
}

export default JoinRequest;
