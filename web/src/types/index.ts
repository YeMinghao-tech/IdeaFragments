export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface Diary {
  id: string;
  content: string;
  images: string[];
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface DiaryInput {
  content: string;
  images?: string[];
  tags?: string[];
}
