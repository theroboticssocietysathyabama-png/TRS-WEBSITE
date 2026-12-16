import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin';

// Dynamically load admin configurations exclusively from environment variables (.env)
function loadAdminConfigs() {
  const configs: { name: string; email: string; password: string }[] = [];
  const defaultNames = ['Alvin', 'Jenna', 'Deva', 'Technical Head', 'Management Head'];

  for (let i = 1; i <= 5; i++) {
    const email = process.env[`ADMIN_${i}_EMAIL`]?.trim();
    const password = process.env[`ADMIN_${i}_PASS`]?.trim();

    if (!email || !password) {
      throw new Error(
        `Missing required credentials for admin ${i} in environment variables (.env). Required: ADMIN_${i}_EMAIL, ADMIN_${i}_PASS`
      );
    }

    configs.push({
      name: defaultNames[i - 1] || `Admin ${i}`,
      email,
      password,
    });
  }

  return configs;
}

const adminsToSeed = loadAdminConfigs();

async function seed() {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not set in environment variables');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected successfully.');

    for (const item of adminsToSeed) {
      const email = item.email.toLowerCase().trim();
      const passwordHash = (Admin as any).hashPassword(item.password);

      const updated = await Admin.findOneAndUpdate(
        { email },
        {
          $set: {
            name: item.name,
            email,
            passwordHash,
            isActive: true,
          },
          $inc: { tokenVersion: 1 },
        },
        { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true, runValidators: true }
      );

      console.log(`Admin created/updated: ${updated.email} (${updated.name})`);
    }

    console.log('All 5 admin accounts successfully provisioned!');
  } catch (err) {
    console.error('Error seeding admins:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
}

seed();
