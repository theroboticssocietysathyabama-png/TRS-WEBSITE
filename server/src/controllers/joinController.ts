import { Request, Response } from 'express';
import JoinRequest from '../models/JoinRequest';
import { sendJoinConfirmationEmail } from '../utils/email';

/**
 * POST /api/join-requests
 * Public endpoint to submit a Join TRS application
 */
export async function submitJoinRequest(req: Request, res: Response) {
  try {
    const { name, email, phone, year, branch, team, reason } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !year) {
      res.status(400).json({ message: 'Full Name, Email, Phone Number, and Year of Study are required.' });
      return;
    }

    // Format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ message: 'Invalid email address format.' });
      return;
    }

    const phoneRegex = /^\d{10}$/; // Basic 10-digit check
    if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
      res.status(400).json({ message: 'Invalid phone number format.' });
      return;
    }

    if (reason && reason.length > 2000) {
      res.status(400).json({ message: 'Reason must be under 2000 characters.' });
      return;
    }

    // Check for duplicates
    const existing = await JoinRequest.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      res.status(400).json({ message: 'An application with this email has already been submitted.' });
      return;
    }

    // Create database entry
    const joinRequest = new JoinRequest({
      name,
      email,
      phone,
      year,
      branch,
      team,
      reason,
    });

    await joinRequest.save();

    // Trigger email send (runs asynchronously)
    sendJoinConfirmationEmail(email, name).catch(err => {
      console.error('Asynchronous email trigger failed:', err);
    });

    res.status(201).json({
      message: 'Application submitted successfully.',
      data: joinRequest,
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
export async function getJoinRequests(req: Request, res: Response) {
  try {
    const requests = await JoinRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error('Error fetching join requests:', error);
    res.status(500).json({ message: 'Server error while fetching applications.' });
  }
}
