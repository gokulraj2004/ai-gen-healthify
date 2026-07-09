import apiClient from './client';
import type { Item, ItemCreate, ItemUpdate, ItemsQueryParams } from '../types/item';
import type { PaginatedResponse } from '../types/api';

export type { ItemsQueryParams };

export const itemsApi = {
  getItems: async (params: ItemsQueryParams | number = 1, pageSize = 10, search?: string): Promise<PaginatedResponse<Item>> => {
    let queryParams: Record<string, string | number>;

    if (typeof params === 'object') {
      queryParams = {
        page: params.page || 1,
        page_size: params.page_size || 10,
      };
      if (params.search) queryParams.search = params.search;
    } else {
      queryParams = { page: params, page_size: pageSize };
      if (search) queryParams.search = search;
    }

    const response = await apiClient.get<PaginatedResponse<Item>>('/items', { params: queryParams });
    return response.data;
  },

  getItem: async (id: string): Promise<Item> => {
    const response = await apiClient.get<Item>(`/items/${id}`);
    return response.data;
  },

  createItem: async (data: ItemCreate): Promise<Item> => {
    const response = await apiClient.post<Item>('/items', data);
    return response.data;
  },

  updateItem: async (id: string, data: ItemUpdate): Promise<Item> => {
    const response = await apiClient.put<Item>(`/items/${id}`, data);
    return response.data;
  },

  deleteItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/items/${id}`);
  },
};