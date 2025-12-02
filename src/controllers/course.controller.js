import { supabase } from '../config/supabase.js';

// Create Course
export const createCourse = async (req, res) => {
  const { title, description, price, duration, image_url } = req.body;

  if (!title || !price) {
    return res.status(400).json({ message: "Title and price are required" });
  }

  const { data, error } = await supabase
    .from('courses')
    .insert([
      {
        title,
        description,
        price,
        duration,
        image_url,
        status: 'active'
      }
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

// Get all courses
export const getCourses = async (req, res) => {
  const { data, error } = await supabase.from('courses').select('*');
  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

// Update course
export const updateCourse = async (req, res) => {
  const { id } = req.params;
  const { title, description, price, duration, image_url, status } = req.body;

  const { data, error } = await supabase
    .from('courses')
    .update({
      title,
      description,
      price,
      duration,
      image_url,
      status
    })
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
};

// Delete course
export const deleteCourse = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('courses')
    .delete()
    .eq('id', id)
    .select();

  if (error) return res.status(400).json({ message: error.message });

  res.json({ message: 'Course deleted', data });
};
