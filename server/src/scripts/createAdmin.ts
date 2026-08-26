import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin';

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const email = 'admin1@trs.com';
    const password = 'Optimusprime@2026';

    // Remove legacy admin accounts
    await Admin.deleteMany({ email: { $in: ['bersinmail@gmail.com', 'admin1@trs.com'] } });

    const admin = new Admin({
      name: 'TRS Admin',
      email,
      role: 'admin',
      isActive: true,
    });
    
    // Hash password with static salt
    admin.passwordHash = (Admin as any).hashPassword(password);
    
    await admin.save();
    console.log(`Admin user ${email} created/updated successfully!`);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
