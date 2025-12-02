// src/services/enrollment.service.js
import { supabase } from '../config/supabase.js';

export const createEnrollment = async (enrollment) => {
  const { data, error } = await supabase
    .from('enrollments')
    .insert([enrollment])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const getEnrollments = async () => {
  const { data, error } = await supabase.from('enrollments').select('*');
  if (error) throw error;
  return data;
};

export const updateEnrollment = async (id, updateData) => {
  const { data, error } = await supabase
    .from('enrollments')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteEnrollment = async (id) => {
  const { data, error } = await supabase.from('enrollments').delete().eq('id', id).select();
  if (error) throw error;
  return data;
};
