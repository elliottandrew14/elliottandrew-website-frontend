// TypeScript types for Elliott Andrew website

export interface Creation {
  _id: string;
  entity_id: string;
  title: string;
  type: 'object' | 'arrangement';
  medium: string[];
  materials: string[];
  year: number;
  created_at: string;
  description: string;
  tags: string[];
  selections: string[];
  context: string;
  format: string[];
  images: string[];
  videos: string[];
  duration: string;
  published: boolean;
  print_ids: string[];
  external_url: string;

  // Location fields (legacy - single string)
  location_created: string;
  location_captured: string;
  location_added: string;

  // Location fields (structured)
  city: string;
  state: string;
  country: string;
  city_created: string;
  state_created: string;
  country_created: string;
  city_captured: string;
  state_captured: string;
  country_captured: string;
  city_added: string;
  state_added: string;
  country_added: string;

  // Connections
  outgoing_connections: string[];
  incoming_connections: string[];
  connection_count: number;

  // Additional metadata
  ulid: string;
  status: string;
  notes: string;
  path: string;
  media_file: string;
  has_folder: boolean;
  aspect_ratio: string;
  size: string;
  contains: string;

  // Date fields
  date_created_year: number | null;
  date_created_month: number | null;
  date_created_day: number | null;
  date_captured_year: number | null;
  date_captured_month: number | null;
  date_captured_day: number | null;
  date_added_year: number | null;
  date_added_month: number | null;
  date_added_day: number | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  total?: number;
  page?: number;
  pages?: number;
  error?: string;
}

export interface StatsResponse {
  total: number;
  by_year: Record<string, number>;
  by_medium: Record<string, number>;
  by_type: Record<string, number>;
  by_tags: Record<string, number>;
}

export interface FilterOptions {
  year?: number | number[];
  month?: number | number[];
  day?: number | number[];
  medium?: string | string[];
  tags?: string | string[];
  type?: 'object' | 'arrangement';
  city?: string | string[];
  state?: string | string[];
  country?: string | string[];
  connections?: string | string[];
  search?: string;
}
