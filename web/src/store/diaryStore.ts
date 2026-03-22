import { create } from 'zustand';
import { api, Diary, Tag } from '../api';

interface DiaryState {
  diaries: Diary[];
  tags: Tag[];
  currentDiary: Diary | null;
  isAuthenticated: boolean;
  currentUser: { id: string; email: string } | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setDiaries: (diaries: Diary[]) => void;
  addDiary: (diary: Diary) => void;
  updateDiary: (id: string, diary: Partial<Diary>) => void;
  deleteDiary: (id: string) => void;
  setCurrentDiary: (diary: Diary | null) => void;
  setTags: (tags: Tag[]) => void;
  addTag: (tag: Tag) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string) => Promise<void>;
  fetchDiaries: () => Promise<void>;
  fetchTags: () => Promise<void>;
  createDiary: (content: string, tagIds?: string[]) => Promise<void>;
  updateDiary: (id: string, content: string, tagIds?: string[]) => Promise<void>;
  removeDiary: (id: string) => Promise<void>;
  createTag: (name: string, color: string) => Promise<void>;
  removeTag: (id: string) => Promise<void>;
  initAuth: () => Promise<void>;
}

export const useDiaryStore = create<DiaryState>((set, get) => ({
  diaries: [],
  tags: [],
  currentDiary: null,
  isAuthenticated: !!api.getToken(),
  currentUser: null,
  isLoading: false,
  error: null,

  setDiaries: (diaries) => set({ diaries }),
  addDiary: (diary) => set((state) => ({ diaries: [diary, ...state.diaries] })),
  updateDiary: (id, diaryUpdate) =>
    set((state) => ({
      diaries: state.diaries.map((d) =>
        d.id === id ? { ...d, ...diaryUpdate, updated_at: new Date().toISOString() } : d
      ),
    })),
  deleteDiary: (id) =>
    set((state) => ({
      diaries: state.diaries.filter((d) => d.id !== id),
      currentDiary: state.currentDiary?.id === id ? null : state.currentDiary,
    })),
  setCurrentDiary: (diary) => set({ currentDiary: diary }),
  setTags: (tags) => set({ tags }),
  addTag: (tag) => set((state) => ({ tags: [...state.tags, tag] })),

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await api.login(email, password);
      const user = await api.getMe();
      set({ isAuthenticated: true, currentUser: { id: user.id, email: user.email }, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },

  logout: () => {
    api.logout();
    set({ isAuthenticated: false, currentUser: null, diaries: [], tags: [] });
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await api.register(email, password);
      await get().login(email, password);
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },

  fetchDiaries: async () => {
    set({ isLoading: true });
    try {
      const diaries = await api.getDiaries();
      set({ diaries, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchTags: async () => {
    try {
      const tags = await api.getTags();
      set({ tags });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  createDiary: async (content, tagIds = []) => {
    set({ isLoading: true, error: null });
    try {
      const diary = await api.createDiary({ content, tag_ids: tagIds });
      set((state) => ({ diaries: [diary, ...state.diaries], isLoading: false }));
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },

  updateDiary: async (id, content, tagIds = []) => {
    set({ isLoading: true, error: null });
    try {
      const diary = await api.updateDiary(id, { content, tag_ids: tagIds });
      set((state) => ({
        diaries: state.diaries.map((d) => (d.id === id ? diary : d)),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },

  removeDiary: async (id) => {
    try {
      await api.deleteDiary(id);
      set((state) => ({
        diaries: state.diaries.filter((d) => d.id !== id),
        currentDiary: state.currentDiary?.id === id ? null : state.currentDiary,
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  createTag: async (name, color) => {
    try {
      const tag = await api.createTag({ name, color });
      set((state) => ({ tags: [...state.tags, tag] }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  removeTag: async (id) => {
    try {
      await api.deleteTag(id);
      set((state) => ({ tags: state.tags.filter((t) => t.id !== id) }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  initAuth: async () => {
    if (!api.getToken()) {
      set({ isAuthenticated: false });
      return;
    }
    try {
      const user = await api.getMe();
      set({ isAuthenticated: true, currentUser: { id: user.id, email: user.email } });
    } catch {
      api.logout();
      set({ isAuthenticated: false, currentUser: null });
    }
  },
}));
