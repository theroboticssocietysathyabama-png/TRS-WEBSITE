import 'dotenv/config';
import mongoose from 'mongoose';
import Member from '../models/Member';

async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is missing');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');
  const members = await Member.find({});
  console.log('Members:');
  console.log(JSON.stringify(members.slice(0, 3), null, 2));
  await mongoose.disconnect();
}

run().catch(console.error);
