import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin';

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const email = 'bersinmail@gmail.com';
    const password = 'Bersin@02092004';

    await Admin.deleteOne({ email });

    const admin = new Admin({
      name: 'Bersin',
      email,
    });
    
    // Hash password with new salt
    admin.passwordHash = (Admin as any).hashPassword(password);
    
    await admin.save();
    console.log('Admin user bersinmail@gmail.com created successfully with new salt!');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
