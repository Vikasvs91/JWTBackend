import { supabase } from '../config/supabase.js';

// Create Business Message
export const createBusinessMessage = async (req, res) => {
  const {
    company_name,
    person_name,
    email,
    phone,
    service_required,
    budget_range,
    message
  } = req.body;

  const { data, error } = await supabase
    .from('contact_messages_business')
    .insert([{
      company_name,
      person_name,
      email,
      phone,
      service_required,
      budget_range,
      message
    }])
    .select()
    .single();

  if (error) return res.status(400).json({ message: error.message });

  res.json(data);
};

// ✅ Get all Business Messages
export const getBusinessMessages = async (req, res) => {
  const { data, error } = await supabase
    .from('contact_messages_business')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json({ message: error.message });

  res.json(data);
};
