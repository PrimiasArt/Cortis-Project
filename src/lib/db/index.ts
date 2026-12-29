import "server-only";
import { hasSupabase } from "../config";
import type { Project, Query, User } from "../types";
import { demoRepo } from "./demo";
import { supabaseRepo } from "./supabase";

export type Repo = {
  list(q: Query): Promise<{ items: Project[]; total: number }>;
  bySlug(slug: string): Promise<Project | null>;
  byId(id: string): Promise<Project | null>;
  insert(p: Project): Promise<void>;
  update(id: string, patch: Partial<Project>): Promise<void>;
  remove(id: string): Promise<void>;
  countSince(authorId: string, iso: string): Promise<number>;
  user(id: string): Promise<User | null>;
  ensureUser(id: string, email: string, displayName: string): Promise<User>;
  users(search?: string): Promise<User[]>;
  setBlocked(id: string, blocked: boolean): Promise<void>;
  logEmail(projectId: string, to: string, ok: boolean): Promise<void>;
};

export const db: Repo = hasSupabase ? supabaseRepo : demoRepo;
