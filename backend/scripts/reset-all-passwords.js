import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../config/db.js';
import bcrypt from 'bcryptjs';

async function resetPasswords() {
  try {
    await sequelize.authenticate();
    console.log('Connected to MySQL...');

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password', salt);
    console.log('Generated hash for "password":', hash);

    await sequelize.query('UPDATE users SET password = :hash', {
      replacements: { hash }
    });
    console.log('Updated users table');

    await sequelize.query('UPDATE faculty_profiles SET password = :hash', {
      replacements: { hash }
    });
    console.log('Updated faculty_profiles table');

    await sequelize.query('UPDATE student_profile SET password = :hash', {
      replacements: { hash }
    });
    console.log('Updated student_profile table');

    console.log('All passwords successfully reset to "password"!');
    process.exit(0);
  } catch (error) {
    console.error('Error resetting passwords:', error);
    process.exit(1);
  }
}

resetPasswords();
