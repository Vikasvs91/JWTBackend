// src/services/contact.service.js
import { supabase } from '../config/supabase.js';

export const createMessage = async (message) => {
  const { data, error } = await supabase
    .from('contact_messages_general')
    .insert([message])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const getMessages = async () => {
  const { data, error } = await supabase.from('contact_messages_general').select('*');
  if (error) throw error;
  return data;
};
