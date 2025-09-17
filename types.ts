export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface Message {
  role: Role;
  content: string;
  imageUrl?: string;
}

export enum LanguageCode {
  ENGLISH = 'en-US',
  HINDI = 'hi-IN',
  MARATHI = 'mr-IN',
}

export interface LanguageOption {
  code: LanguageCode;
  name: string;
}

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface Suggestion {
  label: string;
  prompt: string;
}