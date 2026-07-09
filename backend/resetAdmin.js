import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const resetAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nutritrack');
    console.log('MongoDB connected');

    // Delete existing admin
    await User.deleteOne({ email: 'admin@nutritrack.com' });
    console.log('Deleted old admin user');

    // Create new admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@nutritrack.com',
      password: 'admin123',
      role: 'ADMIN'
    });
    
    console.log('✅ Admin user created successfully!');
    console.log('Email:', admin.email);
    console.log('Password: admin123');
    console.log('Role:', admin.role);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

resetAdmin();
