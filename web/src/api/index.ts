const API_BASE_URL = 'http://localhost:8001';

interface ApiError {
  detail: string;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getToken() {
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({ detail: '请求失败' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  // ============ Auth ============

  async register(email: string, password: string) {
    const response = await this.request<{ id: string; email: string; created_at: string }>(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
    return response;
  }

  async login(email: string, password: string) {
    const response = await this.request<{ access_token: string; token_type: string }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
    this.setToken(response.access_token);
    return response;
  }

  async getMe() {
    return this.request<{ id: string; email: string; created_at: string }>('/api/auth/me');
  }

  logout() {
    this.setToken(null);
  }

  // ============ Diaries ============

  async getDiaries(params?: {
    skip?: number;
    limit?: number;
    tag_id?: string;
    start_date?: string;
    end_date?: string;
    search?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params?.skip) searchParams.set('skip', String(params.skip));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.tag_id) searchParams.set('tag_id', params.tag_id);
    if (params?.start_date) searchParams.set('start_date', params.start_date);
    if (params?.end_date) searchParams.set('end_date', params.end_date);
    if (params?.search) searchParams.set('search', params.search);

    const query = searchParams.toString();
    return this.request<Diary[]>(`/api/diaries${query ? `?${query}` : ''}`);
  }

  async getDiary(id: string) {
    return this.request<Diary>(`/api/diaries/${id}`);
  }

  async createDiary(data: { content: string; images?: string[]; tag_ids?: string[] }) {
    return this.request<Diary>('/api/diaries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateDiary(id: string, data: { content?: string; images?: string[]; tag_ids?: string[] }) {
    return this.request<Diary>(`/api/diaries/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteDiary(id: string) {
    return this.request<void>(`/api/diaries/${id}`, {
      method: 'DELETE',
    });
  }

  // ============ Tags ============

  async getTags() {
    return this.request<Tag[]>('/api/tags');
  }

  async createTag(data: { name: string; color: string }) {
    return this.request<Tag>('/api/tags', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deleteTag(id: string) {
    return this.request<void>(`/api/tags/${id}`, {
      method: 'DELETE',
    });
  }
}

export interface Diary {
  id: string;
  content: string;
  images: string[];
  user_id: string;
  tags: Tag[];
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  created_at: string;
}

export const api = new ApiClient();
