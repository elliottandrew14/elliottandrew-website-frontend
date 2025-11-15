// API integration for Elliott Andrew website

import { Creation, ApiResponse, StatsResponse, FilterOptions } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Fetch all published creations
 */
export async function getCreations(
  page: number = 1,
  limit: number = 25
): Promise<ApiResponse<Creation[]>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/creations?page=${page}&limit=${limit}`,
      { cache: 'no-store' }
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching creations:', error);
    return { success: false, error: 'Failed to fetch creations' };
  }
}

/**
 * Fetch a single creation by ID
 */
export async function getCreation(id: string): Promise<ApiResponse<Creation>> {
  try {
    const response = await fetch(`${API_BASE_URL}/creations/${id}`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching creation ${id}:`, error);
    return { success: false, error: 'Failed to fetch creation' };
  }
}

/**
 * Filter creations by various criteria
 */
export async function filterCreations(
  filters: FilterOptions
): Promise<ApiResponse<Creation[]>> {
  try {
    const params = new URLSearchParams();

    // Add high limit to get all results
    params.append('limit', '10000');

    if (filters.year) {
      const years = Array.isArray(filters.year) ? filters.year : [filters.year];
      params.append('year', years.join(','));
    }

    if (filters.medium) {
      const mediums = Array.isArray(filters.medium) ? filters.medium : [filters.medium];
      params.append('medium', mediums.join(','));
    }

    if (filters.tags) {
      const tags = Array.isArray(filters.tags) ? filters.tags : [filters.tags];
      params.append('tags', tags.join(','));
    }

    if (filters.type) {
      params.append('type', filters.type);
    }

    const response = await fetch(`${API_BASE_URL}/creations/filter?${params.toString()}`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error filtering creations:', error);
    return { success: false, error: 'Failed to filter creations' };
  }
}

/**
 * Search creations by text query
 */
export async function searchCreations(query: string): Promise<ApiResponse<Creation[]>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/creations/search?q=${encodeURIComponent(query)}&limit=10000`,
      { cache: 'no-store' }
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching creations:', error);
    return { success: false, error: 'Failed to search creations' };
  }
}

/**
 * Get connected works for a creation
 */
export async function getConnections(id: string): Promise<ApiResponse<Creation[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/creations/connections/${id}`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching connections for ${id}:`, error);
    return { success: false, error: 'Failed to fetch connections' };
  }
}

/**
 * Get collection statistics
 */
export async function getStats(): Promise<ApiResponse<StatsResponse>> {
  try {
    const response = await fetch(`${API_BASE_URL}/stats`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching stats:', error);
    return { success: false, error: 'Failed to fetch statistics' };
  }
}

/**
 * Fetch all prints with optional filters
 */
export async function getPrints(
  status?: string[],
  page: number = 1,
  limit: number = 100
): Promise<ApiResponse<any[]>> {
  try {
    const params = new URLSearchParams();
    if (status && status.length > 0) {
      params.append('status', status.join(','));
    }
    params.append('page', page.toString());
    params.append('limit', limit.toString());

    const response = await fetch(
      `${API_BASE_URL}/prints?${params.toString()}`,
      { cache: 'no-store' }
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching prints:', error);
    return { success: false, error: 'Failed to fetch prints' };
  }
}

/**
 * Fetch a single print by print_id
 */
export async function getPrint(printId: string): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(`${API_BASE_URL}/prints/${printId}`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching print ${printId}:`, error);
    return { success: false, error: 'Failed to fetch print' };
  }
}

/**
 * Fetch all prints for a specific creation
 */
export async function getPrintsByCreation(entityId: string): Promise<ApiResponse<any[]>> {
  try {
    const response = await fetch(`${API_BASE_URL}/prints/creation/${entityId}`, {
      cache: 'no-store'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching prints for creation ${entityId}:`, error);
    return { success: false, error: 'Failed to fetch prints' };
  }
}
