export interface FortuneResult {
  content: string;
  loading: boolean;
  error: string | null;
}

export interface BaziInput {
  year: number;
  month: number;
  day: number;
  hour: number;
  gender: 'male' | 'female';
}

export interface DreamInput {
  keywords: string;
  detail: string;
}

export interface NameInput {
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
}
