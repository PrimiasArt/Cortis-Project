export const CATEGORIES = {
  "led-screen": "LED Screen",
  charity: "Charity",
  "coffee-event-offline": "Coffee Event/Offline",
  ads: "Ads",
  gift: "Gift",
  transport: "Transport",
  special: "Special",
} as const;
export type Category = keyof typeof CATEGORIES;

export const PROGRESS = { COMPLETED: "Đã hoàn thành", ONGOING: "Đang thực hiện" } as const;
export const MODERATION = { PENDING: "Chờ duyệt", APPROVED: "Đã duyệt", REJECTED: "Bị từ chối" } as const;
export type Moderation = keyof typeof MODERATION;

export type User = { id: string; email: string; displayName: string; role: "USER" | "ADMIN"; isBlocked: boolean };

export type ProjectInput = {
  title: string;
  category: Category;
  location_country: string;
  project_status: keyof typeof PROGRESS;
  source_url: string;
};

export type Project = ProjectInput & {
  id: string;
  slug: string;
  author_id: string;
  image_url: string;
  thumb_url: string;
  moderation_status: Moderation;
  rejection_reason: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Query = {
  status?: Moderation;
  category?: Category;
  authorId?: string;
  search?: string;
  page?: number;
  pageSize?: number;
};
