// src/controllers/auth.controller.js
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { ENV } from '../config/env.js';
import { supabase } from '../config/supabase.js';

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Fetch admin from Supabase
    const { data: admin, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Create JWT
    const token = jwt.sign(
      { id: admin.id, role: admin.role },
      ENV.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ 
      token, 
      admin: { id: admin.id, email: admin.email, role: admin.role } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
