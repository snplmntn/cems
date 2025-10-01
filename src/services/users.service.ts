import { supabase } from "../config/supabase";
import { User } from "../models/cems";
import bcrypt from "bcryptjs";

export const createUser = async (data: Omit<User, "id" | "created_at">) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const { data: row, error } = await supabase
    .from("users")
    .insert({ ...data, password: hashed })
    .select("*")
    .single();
  if (error) throw error;
  return row as User;
};

export const findUserByEmail = async (email: string) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();
  if (error) return null;
  return data as User;
};

export const listUsers = async (page = 1, limit = 20) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  const { data, error, count } = await supabase
    .from("users")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);
  if (error) throw error;
  return { data: (data || []) as User[], total: count || 0 };
};

export const getUser = async (id: string) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as User;
};

export const updateUser = async (id: string, patch: Partial<User>) => {
  const body = { ...patch } as any;
  if (patch.password) body.password = await bcrypt.hash(patch.password, 10);
  const { data, error } = await supabase
    .from("users")
    .update(body)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data as User;
};

export const deleteUser = async (id: string) => {
  const { error } = await supabase.from("users").delete().eq("id", id);
  if (error) throw error;
};
