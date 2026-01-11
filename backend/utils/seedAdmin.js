import User from '../models/User.js';

export const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@nutritrack.com' });
    
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@nutritrack.com',
        password: 'admin123',
        role: 'ADMIN'
      });
      console.log('Admin user seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding admin:', error.message);
  }
};

