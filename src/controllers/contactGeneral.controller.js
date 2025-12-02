import { supabase } from '../config/supabase.js';

// Create General Contact Message
export const createGeneralMessage = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  const { data, error } = await supabase
    .from('contact_messages_general')
    .insert([{ name, email, phone, subject, message }])
    .select()
    .single();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json(data);
};

// Get General Contact Messages (Admin Only)
export const getGeneralMessages = async (req, res) => {
  const { data, error } = await supabase
    .from('contact_messages_general')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json(data);
};
