// src/controllers/admin.controller.js
import { supabase } from '../config/supabase.js';
import bcrypt from 'bcryptjs';

// Create Sub Admin
export const createSubAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Check if email already exists
    const { data: existingAdmin } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single();

    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert Sub Admin
    const { data, error } = await supabase
      .from('admin_users')
      .insert([
        { name, email, password_hash: hashedPassword, role: 'editor' }
      ])
      .select()
      .single();

    if (error) return res.status(400).json({ message: error.message });

    res.json({ message: 'Sub Admin created', data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// List all admins
export const listAdmins = async (req, res) => {
  try {
    const { data, error } = await supabase.from('admin_users').select('*');
    if (error) return res.status(400).json({ message: error.message });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
// Update Admin (Super Admin only)
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    // Only update fields provided
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password_hash = hashedPassword;
    }

    const { data, error } = await supabase
      .from('admin_users')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ message: error.message });

    res.json({ message: 'Admin updated', data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Admin (Super Admin only)
export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch the admin first
    const { data: admin, error: fetchError } = await supabase
      .from('admin_users')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    if (admin.role === 'super_admin') {
      return res.status(403).json({ message: 'Cannot delete Super Admin' });
    }

    // Now delete
    const { data, error } = await supabase
      .from('admin_users')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ message: error.message });

    res.json({ message: 'Admin deleted', data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
