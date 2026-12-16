
const css = `
.jn-page { padding-top: 70px; min-height: 100vh; overflow-x: hidden; width: 100%; max-width: 100vw; }
.jn-hero { padding: 5.5rem 0 4rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; text-align: center; }
.jn-heroContent { max-width: 920px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
.jn-heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  font-weight: 900;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 1.4rem 0;
  text-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
  line-height: 1.15;
  text-align: center;
}
.jn-heroDesc {
  font-family: var(--font-body);
  font-size: clamp(1.05rem, 1.8vw, 1.22rem);
  font-weight: 700;
  color: #e8f0ff;
  line-height: 1.95;
  letter-spacing: 0.015em;
  margin: 0 auto 1.2rem auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 900px;
}
.jn-heroSupport {
  font-family: var(--font-body);
  font-size: 1rem;
  color: rgba(232, 240, 255, 0.8);
  line-height: 1.75;
  margin: 0 auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 860px;
}

.jn-layout { display: grid; grid-template-columns: 1.35fr 1fr; gap: 3.5rem; align-items: start; }

.jn-formTitle {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 1.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.jn-feeBadge {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--cyan);
  background: rgba(0, 212, 255, 0.12);
  border: 1px solid rgba(0, 212, 255, 0.35);
  padding: 4px 12px;
  border-radius: 20px;
}

.jn-form { display: flex; flex-direction: column; gap: 1.3rem; }
.jn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
.jn-field { display: flex; flex-direction: column; gap: 0.4rem; }
.jn-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.85);
  display: flex;
  align-items: center;
  gap: 2px;
}
.jn-req {
  color: var(--cyan);
  font-weight: 900;
  font-size: 0.85rem;
  line-height: 1;
}
.jn-input {
  background: rgba(3, 8, 28, 0.7);
  border: 1px solid rgba(0, 212, 255, 0.2);
  padding: 11px 14px;
  color: var(--white);
  font-family: var(--font-body);
  font-size: 0.95rem;
  outline: none;
  transition: all 0.25s ease;
  width: 100%;
  border-radius: 8px;
}
.jn-input:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 16px rgba(0, 212, 255, 0.18);
  background: rgba(3, 8, 28, 0.9);
}
.jn-input.error {
  border-color: rgba(255, 120, 120, 0.65);
  background: rgba(255, 120, 120, 0.04);
  box-shadow: 0 0 12px rgba(255, 120, 120, 0.12);
}
.jn-input::placeholder { color: rgba(232, 240, 255, 0.35); }
.jn-input option { background: #03081c; color: #fff; }
.jn-textarea { min-height: 120px; resize: vertical; line-height: 1.6; }

/* ── Resume Upload Box ── */
.jn-uploadBox {
  border: 2px dashed rgba(0, 212, 255, 0.35);
  border-radius: 10px;
  padding: 1.5rem 1rem;
  text-align: center;
  background: rgba(0, 212, 255, 0.02);
  transition: all 0.25s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.jn-uploadBox:hover, .jn-uploadBox.dragover {
  border-color: var(--cyan);
  background: rgba(0, 212, 255, 0.08);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.15);
}
.jn-uploadBox.error {
  border-color: rgba(255, 120, 120, 0.5);
  background: rgba(255, 120, 120, 0.03);
}
.jn-uploadIcon { font-size: 2rem; color: var(--cyan); line-height: 1; }
.jn-uploadPrompt {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--cyan);
  font-weight: 700;
  letter-spacing: 0.05em;
}
.jn-uploadSub {
  font-size: 0.75rem;
  color: rgba(232, 240, 255, 0.6);
}
.jn-browseBtn {
  margin-top: 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #03081c;
  background: var(--cyan);
  border: none;
  padding: 5px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.2s;
}
.jn-browseBtn:hover { opacity: 0.9; }

.jn-fileSelected {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.35);
  padding: 12px 16px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: #fff;
  gap: 1rem;
}
.jn-fileMeta {
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.jn-fileRemove {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: rgba(232, 240, 255, 0.8);
  cursor: pointer;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.72rem;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.jn-fileRemove:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(0, 212, 255, 0.4);
  color: #fff;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.2);
}

.jn-error {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: #ff9999;
  letter-spacing: 0.04em;
  margin-top: 3px;
}
.jn-submitError {
  background: rgba(255, 120, 120, 0.08);
  border: 1px solid rgba(255, 120, 120, 0.28);
  color: #ffb3b3;
  padding: 12px 16px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.5;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
}

/* ── Closed Banner ── */
.jn-closedCard {
  background: rgba(3, 8, 28, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 16px;
  padding: 3.5rem 2rem;
  text-align: center;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
  position: relative;
  overflow: hidden;
}
.jn-closedCard::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent);
}
.jn-closedBadge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(232, 240, 255, 0.75);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 6px 18px;
  border-radius: 20px;
  margin-bottom: 1.25rem;
}
.jn-closedTitle {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 900;
  color: #ffffff;
  margin-bottom: 0.85rem;
  text-transform: uppercase;
}
.jn-closedDesc {
  font-family: var(--font-body);
  font-size: 1.05rem;
  color: rgba(232, 240, 255, 0.75);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.7;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

.jn-success {
  text-align: center;
  padding: 3.5rem 2rem;
  border: 1px solid rgba(0, 212, 255, 0.35);
  background: rgba(0, 212, 255, 0.03);
  border-radius: 14px;
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.1);
}
.jn-checkIcon { font-size: 3rem; color: var(--cyan); text-shadow: 0 0 24px rgba(0,212,255,0.7); margin-bottom: 1.25rem; }
.jn-success h3 { font-family: var(--font-display); font-size: 1.4rem; color: var(--white); margin-bottom: 0.75rem; letter-spacing: 0.05em; text-transform: uppercase; }
.jn-success p {
  color: rgba(232,240,255,0.75);
  line-height: 1.8;
  max-width: 480px;
  margin: 0 auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

.jn-contactCard { margin-top: 1.5rem; border: 1px solid rgba(0,212,255,0.15); background: rgba(0,212,255,0.03); padding: 1.4rem; border-radius: 10px; }
.jn-contactTitle { font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.9rem; }
.jn-contactEmail { display: block; color: var(--cyan); font-size: 0.9rem; margin-bottom: 0.75rem; transition: opacity 0.2s; }
.jn-contactEmail:hover { opacity: 0.75; }
.jn-socialLinks { display: flex; gap: 1rem; }
.jn-socialLinks a { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; color: rgba(232,240,255,0.65); transition: color 0.2s; }
.jn-socialLinks a:hover { color: var(--cyan); }

.jn-plan { border: 1px solid rgba(0,212,255,0.3); background: rgba(0,212,255,0.025); padding: 2rem; margin-bottom: 1.25rem; position: relative; border-radius: 12px; }
.jn-plan::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg, transparent, var(--cyan), transparent); border-radius: 12px 12px 0 0; }
.jn-planBadge { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--cyan); opacity: 0.85; margin-bottom: 0.5rem; }
.jn-planName { font-family: var(--font-display); font-size: 1.15rem; font-weight: 900; color: var(--white); margin-bottom: 0.4rem; }
.jn-planPrice { font-family: var(--font-display); font-size: 2.6rem; font-weight: 900; color: var(--cyan); text-shadow: 0 0 20px rgba(0,212,255,0.35); }
.jn-planPeriod { font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.12em; color: #e8f0ff; margin-bottom: 1.5rem; font-weight: 700; }
.jn-perks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
.jn-perk { font-size: 0.88rem; color: rgba(232,240,255,0.85); display: flex; align-items: flex-start; gap: 8px; line-height: 1.4; }

.jn-stepsCard { border: 1px solid var(--border); background: rgba(0,212,255,0.02); padding: 1.4rem; border-radius: 10px; }
.jn-stepsTitle { font-family: var(--font-display); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 1rem; }
.jn-steps { display: flex; flex-direction: column; gap: 0.65rem; }
.jn-step { display: flex; align-items: center; gap: 0.75rem; }
.jn-stepNum { font-family: var(--font-display); font-size: 0.95rem; font-weight: 900; color: rgba(0,212,255,0.35); flex-shrink: 0; min-width: 26px; }
.jn-stepText { font-size: 0.95rem; color: rgba(232,240,255,0.82); }

@media (max-width: 900px) {
  .jn-layout { grid-template-columns: 1fr; gap: 2.5rem; }
  .jn-hero { padding: 3.5rem 0 2.5rem; }
}
@media (max-width: 640px) {
  .jn-row { grid-template-columns: 1fr; gap: 1rem; }
  .jn-perks { grid-template-columns: 1fr; }
  .jn-card { padding: 1.5rem 1.15rem; border-radius: 14px; }
}
@media (max-width: 480px) {
  .jn-hero { padding: 2.75rem 0 2rem; }
  .jn-heroTitle { font-size: clamp(1.8rem, 8.5vw, 2.4rem); margin-bottom: 0.85rem; }
  .jn-heroDesc { font-size: 0.98rem; line-height: 1.7; margin-bottom: 0.85rem; }
  .jn-layout { gap: 2rem; }
  .jn-card { padding: 1.25rem 1.15rem; }
  .jn-input { padding: 10px 12px; font-size: 0.92rem; min-height: 44px; }
  .jn-textarea { min-height: 100px; }
  .jn-plan { padding: 1.4rem 1.15rem; }
  .jn-planPrice { font-size: 2.2rem; }
  .jn-stepsCard { padding: 1.25rem 1.15rem; }
  .jn-uploadBox { padding: 1.25rem 1rem; }
  .jn-heroSupport { font-size: 0.92rem; }
}
`;

import { useState, useEffect, useRef } from 'react';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { submitJoinRequest, fetchRecruitmentStatus } from '../../services/website/websiteService';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';

const PERKS = [
  'Full hardware lab access', 'Component pool borrowing', 'Project team eligibility',
  'Competition team selection', 'Mentorship from seniors', 'Blog publishing rights',
  'Certificate of participation', 'Priority workshop seats', 'Access to all club events', 'TRS identity card',
];
const STEPS = ['Application', 'Confirmation email', 'Screening & Review', 'Profile evaluation', 'Shortlisting', 'Final selection', 'Team onboarding'];
const RECRUITMENT_TEAMS = [
  'Technical',
  'Research and Development',
  'Management',
  'Design & Media',
  'Logistics',
] as const;

export default function Join() {
  const [form, setForm] = useState({
    name: '',
    registerNumber: '',
    email: '',
    phone: '',
    year: '',
    branch: '',
    team: '',
    skills: '',
    interestReason: '',
    linkedinUrl: '',
    githubUrl: '',
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recruitmentOpen, setRecruitmentOpen] = useState(false);
  const [statusError, setStatusError] = useState('');
  const [checkingStatus, setCheckingStatus] = useState(true);

  const pageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef<boolean>(false);

  useScrollAnimations(pageRef, [submitted, recruitmentOpen]);

  useEffect(() => {
    let isMounted = true;
    fetchRecruitmentStatus()
      .then(res => {
        if (isMounted) {
          setRecruitmentOpen(Boolean(res.isOpen));
          setStatusError('');
        }
      })
      .catch(err => {
        if (isMounted) {
          setRecruitmentOpen(false);
          setStatusError(
            err instanceof Error && err.message
              ? err.message
              : 'Recruitment status is temporarily unavailable. Please try again shortly.'
          );
        }
      })
      .finally(() => {
        if (isMounted) setCheckingStatus(false);
      });
    return () => { isMounted = false; };
  }, []);

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[k];
        return copy;
      });
    }
  };

  const processFile = (file: File) => {
    const allowedExt = /\.(pdf|doc|docx)$/i;
    if (!allowedExt.test(file.name)) {
      setErrors(prev => ({ ...prev, resume: 'Only PDF, DOC, and DOCX files are allowed.' }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, resume: 'Resume file must be under 10MB.' }));
      return;
    }

    setResumeFile(file);
    setErrors(prev => {
      const copy = { ...prev };
      delete copy.resume;
      return copy;
    });
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const removeFile = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setErrors(prev => {
      const copy = { ...prev };
      delete copy.resume;
      return copy;
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) newErrors.name = 'Full Name is required.';
    if (!form.registerNumber.trim()) {
      newErrors.registerNumber = 'Register Number is required.';
    } else if (form.registerNumber.trim().length > 50) {
      newErrors.registerNumber = 'Register Number must be 50 characters or fewer.';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone Number is required.';
    } else if (digits.length < 10) {
      newErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }

    if (!form.year) newErrors.year = 'Please select your Year of Study.';
    if (!form.branch.trim()) newErrors.branch = 'Branch / Department is required.';
    if (!form.team) {
      newErrors.team = 'Please select your preferred team.';
    } else if (form.team.toLowerCase() === 'admin') {
      newErrors.team = 'The Admin team is not open for public recruitment. Please select Technical, Research and Development, Management, Design & Media, or Logistics.';
    }
    if (!form.skills.trim()) newErrors.skills = 'Skills & capabilities are required.';
    if (!form.interestReason.trim()) {
      newErrors.interestReason = 'Please explain your interest in the selected team.';
    }

    // Optional LinkedIn URL Validation
    const cleanLinkedIn = form.linkedinUrl.trim();
    if (cleanLinkedIn) {
      const urlToTest = /^https?:\/\//i.test(cleanLinkedIn) ? cleanLinkedIn : `https://${cleanLinkedIn}`;
      try {
        const parsed = new URL(urlToTest);
        const host = parsed.hostname.toLowerCase();
        if (host !== 'linkedin.com' && !host.endsWith('.linkedin.com')) {
          newErrors.linkedinUrl = 'Please provide a valid LinkedIn profile URL (e.g. https://www.linkedin.com/in/username).';
        }
      } catch {
        newErrors.linkedinUrl = 'Please provide a valid LinkedIn URL.';
      }
    }

    // Optional GitHub URL Validation
    const cleanGitHub = form.githubUrl.trim();
    if (cleanGitHub) {
      const urlToTest = /^https?:\/\//i.test(cleanGitHub) ? cleanGitHub : `https://${cleanGitHub}`;
      try {
        const parsed = new URL(urlToTest);
        const host = parsed.hostname.toLowerCase();
        if (host !== 'github.com' && host !== 'www.github.com') {
          newErrors.githubUrl = 'Please provide a valid GitHub profile URL (e.g. https://github.com/username).';
        }
      } catch {
        newErrors.githubUrl = 'Please provide a valid GitHub URL.';
      }
    }

    // Optional Resume Validation (only validate if user attached a file)
    if (resumeFile) {
      const allowedExt = /\.(pdf|doc|docx)$/i;
      if (!allowedExt.test(resumeFile.name)) {
        newErrors.resume = 'Only PDF, DOC, and DOCX files are allowed.';
      } else if (resumeFile.size > 10 * 1024 * 1024) {
        newErrors.resume = 'Resume file must be under 10MB.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (submittingRef.current) return;
    setSubmitError('');
    if (!validate()) {
      setSubmitError('Please fix the highlighted errors and fill all required fields.');
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    try {
      const cleanLinkedIn = form.linkedinUrl.trim();
      const cleanGitHub = form.githubUrl.trim();

      const payload: Record<string, any> = {
        name: form.name.trim(),
        registerNumber: form.registerNumber.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        year: form.year,
        branch: form.branch.trim(),
        team: form.team,
        teams: [form.team],
        skills: form.skills.trim(),
        interestReason: form.interestReason.trim(),
        reason: form.interestReason.trim(),
        linkedinUrl: cleanLinkedIn ? (/^https?:\/\//i.test(cleanLinkedIn) ? cleanLinkedIn : `https://${cleanLinkedIn}`) : '',
        githubUrl: cleanGitHub ? (/^https?:\/\//i.test(cleanGitHub) ? cleanGitHub : `https://${cleanGitHub}`) : '',
      };

      if (resumeFile) {
        const data = new FormData();
        Object.keys(payload).forEach(key => {
          const val = payload[key];
          data.append(key, Array.isArray(val) ? JSON.stringify(val) : val);
        });
        data.append('resume', resumeFile);
        data.append('resumeName', resumeFile.name);
        await submitJoinRequest(data);
      } else {
        // No resume uploaded — optional submission
        await submitJoinRequest(payload);
      }

      setSubmitted(true);
    } catch (err: unknown) {
      console.error('Join submission error:', err);
      const msg =
        (err as { response?: { data?: { message?: string; error?: string } } })?.response?.data?.message ||
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        (err as Error)?.message ||
        'Unable to submit your application. Please check your details and try again.';
      setSubmitError(msg);
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <div className={"jn-page"} ref={pageRef}>
      <style>{css}</style>
      {loading && <Loader fullScreen={true} />}

      {/* Hero Section */}
      <section className={"jn-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up" className="jn-heroContent">
            <h1 className="jn-heroTitle">JOIN THE <span className="accent">ROBOTICS SOCIETY</span></h1>
            <p className={"jn-heroDesc"}>
              Step into a community driven by curiosity, technical excellence, and the pursuit of meaningful innovation. The Robotics Society — Sathyabama brings together aspiring engineers who are eager to learn, collaborate, experiment, and transform ambitious ideas into practical solutions.
            </p>
            <p className={"jn-heroSupport"}>
              Choose the team that aligns with your interests and strengths, tell us what drives your interest, and showcase your capabilities through your application. Every contribution matters, and every journey begins with the willingness to learn and build.
            </p>
          </div>
        </div>
      </section>

      <section className={`section section-darker`}>
        <div className="container">
          <div className={"jn-layout"}>

            {/* Left Column: Form or Closed Banner */}
            <div style={{ position: 'relative' }} data-reveal="left">
              <div className={"jn-formTitle"}>
                <span>Application Form</span>
              </div>

              {checkingStatus ? (
                <div style={{ padding: '4rem 0', textAlign: 'center' }}>
                  <Loader fullScreen={false} />
                </div>
              ) : statusError ? (
                /* Service Unavailable State (Fail-Closed) */
                <div className="jn-closedCard">
                  <div className="jn-closedBadge">● SERVICE UNAVAILABLE</div>
                  <h3 className="jn-closedTitle">Unable to Verify Recruitment Status</h3>
                  <p className="jn-closedDesc">{statusError}</p>
                </div>
              ) : !recruitmentOpen ? (
                /* Recruitment Closed State */
                <div className="jn-closedCard">
                  <div className="jn-closedBadge">● RECRUITMENT CLOSED</div>
                  <h3 className="jn-closedTitle">Recruitment is Closed</h3>
                  <p className="jn-closedDesc">
                    Recruitment is currently closed. Please check back for the next intake.
                  </p>
                </div>
              ) : submitted ? (
                /* Submission Success State */
                <div className={"jn-success"}>
                  <div className={"jn-checkIcon"}>
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3>APPLICATION RECEIVED</h3>
                  <p>
                    Thank you for applying to The Robotics Society — Sathyabama! A confirmation email has been sent to <strong>{form.email}</strong>. Our team will review your application and resume shortly.
                  </p>
                </div>
              ) : (
                /* Active Recruitment Form — Every field mandatory */
                <div className={"jn-form"}>

                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label htmlFor="jn-name" className={"jn-label"}>
                        Full Name <span className="jn-req">*</span>
                      </label>
                      <input
                        id="jn-name"
                        className={`jn-input ${errors.name ? 'error' : ''}`}
                        value={form.name}
                        onChange={e => set('name', e.target.value)}
                        placeholder="Your full name"
                      />
                      {errors.name && <span className="jn-error">{errors.name}</span>}
                    </div>

                    <div className={"jn-field"}>
                      <label htmlFor="jn-register-number" className={"jn-label"}>
                        Register Number <span className="jn-req">*</span>
                      </label>
                      <input
                        id="jn-register-number"
                        className={`jn-input ${errors.registerNumber ? 'error' : ''}`}
                        value={form.registerNumber}
                        onChange={e => set('registerNumber', e.target.value)}
                        placeholder="e.g. 43110001"
                        maxLength={50}
                      />
                      {errors.registerNumber && <span className="jn-error">{errors.registerNumber}</span>}
                    </div>
                  </div>

                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label htmlFor="jn-email" className={"jn-label"}>
                        Email Address <span className="jn-req">*</span>
                      </label>
                      <input
                        id="jn-email"
                        className={`jn-input ${errors.email ? 'error' : ''}`}
                        type="email"
                        value={form.email}
                        onChange={e => set('email', e.target.value)}
                        placeholder="your@sathyabama.ac.in"
                      />
                      {errors.email && <span className="jn-error">{errors.email}</span>}
                    </div>

                    <div className={"jn-field"}>
                      <label htmlFor="jn-phone" className={"jn-label"}>
                        Phone Number <span className="jn-req">*</span>
                      </label>
                      <input
                        id="jn-phone"
                        className={`jn-input ${errors.phone ? 'error' : ''}`}
                        type="tel"
                        value={form.phone}
                        onChange={e => set('phone', e.target.value)}
                        placeholder="10-digit mobile number"
                      />
                      {errors.phone && <span className="jn-error">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label htmlFor="jn-year" className={"jn-label"}>
                        Year of Study <span className="jn-req">*</span>
                      </label>
                      <select
                        id="jn-year"
                        className={`jn-input ${errors.year ? 'error' : ''}`}
                        value={form.year}
                        onChange={e => set('year', e.target.value)}
                      >
                        <option value="">Select year</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                      {errors.year && <span className="jn-error">{errors.year}</span>}
                    </div>

                    <div className={"jn-field"}>
                      <label htmlFor="jn-branch" className={"jn-label"}>
                        Branch / Department <span className="jn-req">*</span>
                      </label>
                      <input
                        id="jn-branch"
                        className={`jn-input ${errors.branch ? 'error' : ''}`}
                        value={form.branch}
                        onChange={e => set('branch', e.target.value)}
                        placeholder="ECE, CSE, Mechanical, Mechatronics..."
                      />
                      {errors.branch && <span className="jn-error">{errors.branch}</span>}
                    </div>
                  </div>

                  <div className={"jn-field"}>
                    <label htmlFor="jn-team" className={"jn-label"}>
                      Preferred Team <span className="jn-req">*</span>
                    </label>
                    <select
                      id="jn-team"
                      className={`jn-input ${errors.team ? 'error' : ''}`}
                      value={form.team}
                      onChange={e => set('team', e.target.value)}
                    >
                      <option value="">Select a team</option>
                      {RECRUITMENT_TEAMS.map(teamOption => (
                        <option key={teamOption} value={teamOption}>
                          {teamOption}
                        </option>
                      ))}
                    </select>
                    {errors.team && <span className="jn-error">{errors.team}</span>}
                  </div>

                  {/* Online Profiles: LinkedIn & GitHub */}
                  <div className={"jn-row"}>
                    <div className={"jn-field"}>
                      <label htmlFor="jn-linkedin" className={"jn-label"}>
                        LinkedIn Profile
                      </label>
                      <input
                        id="jn-linkedin"
                        type="url"
                        className={`jn-input ${errors.linkedinUrl ? 'error' : ''}`}
                        value={form.linkedinUrl}
                        onChange={e => set('linkedinUrl', e.target.value)}
                        placeholder="https://www.linkedin.com/in/your-profile"
                      />
                      {errors.linkedinUrl && <span className="jn-error">{errors.linkedinUrl}</span>}
                    </div>

                    <div className={"jn-field"}>
                      <label htmlFor="jn-github" className={"jn-label"}>
                        GitHub Profile
                      </label>
                      <input
                        id="jn-github"
                        type="url"
                        className={`jn-input ${errors.githubUrl ? 'error' : ''}`}
                        value={form.githubUrl}
                        onChange={e => set('githubUrl', e.target.value)}
                        placeholder="https://github.com/username"
                      />
                      {errors.githubUrl && <span className="jn-error">{errors.githubUrl}</span>}
                    </div>
                  </div>

                  <div className={"jn-field"}>
                    <label htmlFor="jn-skills" className={"jn-label"}>
                      Skills & Capabilities <span className="jn-req">*</span>
                    </label>
                    <input
                      id="jn-skills"
                      className={`jn-input ${errors.skills ? 'error' : ''}`}
                      value={form.skills}
                      onChange={e => set('skills', e.target.value)}
                      placeholder="e.g. CAD Modeling, Arduino/C++, ROS, Python, UI Design, Video Editing, Event Coordination"
                    />
                    {errors.skills && <span className="jn-error">{errors.skills}</span>}
                  </div>

                  {/* Mandatory Team Interest Question — Dynamically refers to selected team */}
                  <div className={"jn-field"}>
                    <label htmlFor="jn-interest" className={"jn-label"}>
                      Explain your interest in the {form.team ? `${form.team} Team` : 'selected team'} <span className="jn-req">*</span>
                    </label>
                    <textarea
                      id="jn-interest"
                      className={`jn-input jn-textarea ${errors.interestReason ? 'error' : ''}`}
                      value={form.interestReason}
                      onChange={e => set('interestReason', e.target.value)}
                      placeholder={
                        form.team
                          ? `Tell us why you are interested in the ${form.team} Team, what skills or experience you bring, and what you hope to contribute.`
                          : 'Tell us why you are interested in this team, what skills or experience you bring, and what you hope to contribute.'
                      }
                      rows={4}
                    />
                    {errors.interestReason && <span className="jn-error">{errors.interestReason}</span>}
                  </div>

                  {/* Resume Upload */}
                  <div className={"jn-field"}>
                    <label className={"jn-label"}>
                      Resume (PDF, DOC, DOCX)
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      id="resume-file-input"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      onChange={handleFileInput}
                    />

                    {resumeFile ? (
                      <div className="jn-fileSelected">
                        <div className="jn-fileMeta">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                          </svg>
                          <div>
                            <div style={{ fontWeight: 700, color: '#fff' }}>{resumeFile.name}</div>
                            <div style={{ fontSize: '0.72rem', color: 'rgba(232, 240, 255, 0.6)' }}>
                              {(resumeFile.size / 1024).toFixed(1)} KB — Ready to upload
                            </div>
                          </div>
                        </div>
                        <button type="button" className="jn-fileRemove" onClick={removeFile}>
                          Remove Resume
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`jn-uploadBox ${isDragging ? 'dragover' : ''} ${errors.resume ? 'error' : ''}`}
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={e => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={e => {
                          e.preventDefault();
                          setIsDragging(false);
                          const file = e.dataTransfer.files?.[0];
                          if (file) processFile(file);
                        }}
                      >
                        <span className="jn-uploadIcon">
                          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                          </svg>
                        </span>
                        <span className="jn-uploadPrompt">
                          Click to Browse or Drag &amp; Drop Resume
                        </span>
                        <span className="jn-uploadSub">
                          Supports PDF, DOC, DOCX (Max 10MB)
                        </span>
                        <button
                          type="button"
                          className="jn-browseBtn"
                          onClick={e => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                        >
                          Browse File
                        </button>
                      </div>
                    )}
                    {errors.resume && <span className="jn-error">{errors.resume}</span>}
                  </div>

                  {submitError && <div className={"jn-submitError"}>{submitError}</div>}

                  <button className="btn" onClick={submit} disabled={loading} style={{ marginTop: '0.5rem' }}>
                    <span>{loading ? 'Submitting Application...' : 'JOIN NOW — Submit Application →'}</span>
                  </button>
                </div>
              )}

              <div className={"jn-contactCard"}>
                <div className={"jn-contactTitle"}>Direct Queries</div>
                <a href="mailto:theroboticssocietysathyabama@gmail.com" className={"jn-contactEmail"}>theroboticssocietysathyabama@gmail.com</a>
                <div className={"jn-socialLinks"}>
                  <a href="https://www.linkedin.com/company/the-robotics-society-sathyabama/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="https://www.instagram.com/trs.sist" target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
              </div>
            </div>

            {/* Right Column: Plan & Details */}
            <div data-reveal="right">
              <p className="section-label">Membership Details</p>
              <div className={"jn-plan"}>
                <div className={"jn-planBadge"}>◈ Individual Membership</div>
                <div className={"jn-planName"}>TRS Member Intake</div>
                <div className={"jn-planPrice"}>₹650</div>
                <div className={"jn-planPeriod"}>Registration Fee: ₹650 per member</div>
                <div className={"jn-perks"}>
                  {PERKS.map(p => (
                    <div key={p} className={"jn-perk"}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={"jn-stepsCard"}>
                <div className={"jn-stepsTitle"}>Intake Process</div>
                <div className={"jn-steps"}>
                  {STEPS.map((s, i) => (
                    <div key={s} className={"jn-step"}>
                      <span className={"jn-stepNum"}>0{i + 1}</span>
                      <span className={"jn-stepText"}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
