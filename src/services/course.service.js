// src/services/course.service.js
import { supabase } from '../config/supabase.js';

export const createCourse = async ({ title, description }) => {
  const { data, error } = await supabase
    .from('courses')
    .insert([{ title, description }])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const getCourses = async () => {
  const { data, error } = await supabase.from('courses').select('*');
  if (error) throw error;
  return data;
};

export const updateCourse = async (id, { title, description }) => {
  const { data, error } = await supabase
    .from('courses')
    .update({ title, description })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteCourse = async (id) => {
  const { data, error } = await supabase.from('courses').delete().eq('id', id).select();
  if (error) throw error;
  return data;
};
