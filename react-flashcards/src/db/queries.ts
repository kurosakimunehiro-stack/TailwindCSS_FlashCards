const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';

export interface Flashcard {
  id: number;
  category: string;
  question: string;
  answer: string;
  reference_url: string | null;
  note: string;
  mastered: number;
  created_at: string;
}

export const getAllCards = async (): Promise<Flashcard[]> => {
  const response = await fetch(`${API_BASE}/cards`);
  return response.json();
};

export const updateMastered = async (id: number, mastered: boolean): Promise<void> => {
  await fetch(`${API_BASE}/cards/${id}/mastered`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mastered })
  });
};

export const resetAllMastered = async (): Promise<void> => {
  await fetch(`${API_BASE}/cards/reset`, {
    method: 'POST'
  });
};

export const addCard = async (category: string, question: string, answer: string, referenceUrl?: string): Promise<void> => {
  await fetch(`${API_BASE}/cards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category, question, answer, reference_url: referenceUrl })
  });
};

export const deleteCard = async (id: number): Promise<void> => {
  await fetch(`${API_BASE}/cards/${id}`, {
    method: 'DELETE'
  });
};

export const updateNote = async (id: number, note: string): Promise<void> => {
  await fetch(`${API_BASE}/cards/${id}/note`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note })
  });
};
