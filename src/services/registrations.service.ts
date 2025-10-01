import { supabase } from "../config/supabase";
import { Registration } from "../models/cems";

export const listRegistrationsForEvent = async (eventId: string) => {
  const { data, error } = await supabase
    .from("registrations")
    .select("*")
    .eq("event_id", eventId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []) as Registration[];
};

export const createRegistration = async (
  payload: Omit<Registration, "id" | "created_at">
) => {
  const { data, error } = await supabase
    .from("registrations")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  if (!data) {
    throw new Error(
      "Registration creation failed: no data returned from database."
    );
  }
  return data as Registration;
};

export const updateRegistration = async (
  id: string,
  patch: Partial<Registration>
) => {
  const { data, error } = await supabase
    .from("registrations")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data as Registration;
};
