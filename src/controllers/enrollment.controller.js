import { supabase } from '../config/supabase.js';

// Create Enrollment
export const createEnrollment = async (req, res) => {
  const { student_name, email, phone, course_id, status } = req.body;

  if (!student_name || !email || !course_id) {
    return res.status(400).json({ message: "student_name, email, and course_id are required" });
  }

  const { data, error } = await supabase
    .from('enrollments')
    .insert([{ student_name, email, phone, course_id, status }])
    .select()
    .single();

  if (error) return res.status(400).json({ message: error.message });

  res.json({
    message: "Enrollment created successfully",
    data
  });
};

// Get all enrollments
export const getEnrollments = async (req, res) => {
  const { data, error } = await supabase.from('enrollments').select('*');
  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

// Update enrollment
export const updateEnrollment = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const { data, error } = await supabase
    .from('enrollments')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

// Delete enrollment
export const deleteEnrollment = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('enrollments')
    .delete()
    .eq('id', id)
    .select();

  if (error) return res.status(400).json({ message: error.message });

  res.json({ message: 'Enrollment deleted', data });
};
