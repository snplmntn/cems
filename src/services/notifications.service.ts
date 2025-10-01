import { supabase } from "../config/supabase";
import { Notification } from "../models/cems";

export const listNotificationsForUser = async (userId: string) => {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []) as Notification[];
};

export const createNotification = async (
  payload: Omit<Notification, "id" | "created_at" | "read_status">
) => {
  const { data, error } = await supabase
    .from("notifications")
    .insert({ ...payload, read_status: false })
    .select("*")
    .single();
  if (error) throw error;
  return data as Notification;
};

export const markNotificationRead = async (id: string) => {
  const { data, error } = await supabase
    .from("notifications")
    .update({ read_status: true })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data as Notification;
};
