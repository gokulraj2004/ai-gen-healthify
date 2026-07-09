export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
}

export interface ItemCreate {
  title: string;
  description: string;
  category: string;
}

export interface ItemUpdate {
  title?: string;
  description?: string;
  category?: string;
  status?: string;
}

export interface ItemsQueryParams {
  page?: number;
  page_size?: number;
  search?: string;
}