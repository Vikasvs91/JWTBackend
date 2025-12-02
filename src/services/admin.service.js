// src/services/admin.service.js
import { supabase } from '../config/supabase.js';

/**
 * Create a Sub Admin
 */
export const createSubAdmin = async ({ email, password }) => {
  const { data, error } = await supabase
    .from('admin_users')
    .insert([{ email, password, role: 'sub_admin' }])
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Get all admins
 */
export const getAllAdmins = async () => {
  const { data, error } = await supabase.from('admin_users').select('*');
  if (error) throw error;
  return data;
};

/**
 * Get admin by email
 */
export const getAdminByEmail = async (email) => {
  const { data, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('email', email)
    .single();
  if (error) throw error;
  return data;
};
