import { ENV } from '../config/env';

export async function apiFetch<T>(url: string): Promise<T> {
  const response = await fetch(`${ENV.API_URL}${url}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return await response.json();
}