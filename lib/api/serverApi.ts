import { cookies } from 'next/headers';
import type { AxiosResponse } from 'axios';
import { api } from './api';
import type { Note, NoteTag } from '@/types/note';
import type { User } from '@/types/user';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag;
}

async function cookieHeader(requestCookie?: string) {
  if (requestCookie !== undefined) return requestCookie;

  const cookieStore = await cookies();
  return cookieStore.toString();
}

export const fetchNotes = async (
  params: FetchNotesParams = {}
): Promise<FetchNotesResponse> => {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params,
    headers: { Cookie: await cookieHeader() },
  });
  return data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: { Cookie: await cookieHeader() },
  });
  return data;
};

export const getMe = async (): Promise<User> => {
  const { data } = await api.get<User>('/users/me', {
    headers: { Cookie: await cookieHeader() },
  });
  return data;
};

export const checkSession = async (
  requestCookie?: string
): Promise<AxiosResponse<{ success: boolean }>> => {
  return api.get<{ success: boolean }>('/auth/session', {
    headers: { Cookie: await cookieHeader(requestCookie) },
  });
};
