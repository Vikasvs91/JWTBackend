// scripts/seedAdmin.js
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

const seedAdmin = async () => {
  try {
    const hashedPassword = await bcrypt.hash(process.env.MAIN_ADMIN_PASSWORD, 10);

    const { data, error } = await supabase
      .from('admin_users')
      .insert([
        {
          name: process.env.MAIN_ADMIN_NAME,
          email: process.env.MAIN_ADMIN_EMAIL,
          password_hash: hashedPassword,
          role: 'super_admin'
        }
      ])
      .select();

    if (error) {
      console.error('Error inserting admin:', error);
    } else {
      console.log('Main Admin created:', data);
    }

    process.exit(0);
  } catch (err) {
    console.error('Unexpected error:', err);
    process.exit(1);
  }
};

seedAdmin();
