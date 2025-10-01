import { supabase } from "../config/supabase";
import { Event } from "../models/cems";
import { randomUUID } from "crypto";

const popularCache: { data: Event[]; ts: number } = { data: [], ts: 0 };
const POPULAR_TTL_MS = 60_000;

export const listEvents = async (page = 1, limit = 20) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  const { data, error, count } = await supabase
    .from("events")
    .select("*", { count: "exact" })
    .order("date", { ascending: true })
    .range(from, to);
  if (error) throw error;
  return { data: (data || []) as Event[], total: count || 0 };
};

export const getEvent = async (id: string) => {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as Event;
};

export const createEvent = async (
  payload: Omit<Event, "id" | "created_at">
) => {
  // Generate a CEMS-prefixed event ID
  const eventId = `CEMS-${randomUUID()}`;
  const { data, error } = await supabase
    .from("events")
    .insert({ ...payload, id: eventId })
    .select("*")
    .single();
  if (error) throw error;
  popularCache.ts = 0; // invalidate cache
  return data as Event;
};

export const updateEvent = async (id: string, patch: Partial<Event>) => {
  const { data, error } = await supabase
    .from("events")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  popularCache.ts = 0;
  return data as Event;
};

export const deleteEvent = async (id: string) => {
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
  popularCache.ts = 0;
};

export const getPopularEvents = async () => {
  const now = Date.now();
  if (now - popularCache.ts < POPULAR_TTL_MS) return popularCache.data;
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);
  if (error) throw error;
  popularCache.data = (data || []) as Event[];
  popularCache.ts = now;
  return popularCache.data;
};
