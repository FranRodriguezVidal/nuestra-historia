// Servicio de API — cliente para el backend Worker

const API_BASE = '/api';

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  health: () => request<{ status: string; timestamp: string }>('/health'),

  sendFeedback: (payload: {
    type: string;
    sectionId: string;
    value: string | string[];
  }) =>
    request('/feedback', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  sendVote: (payload: { questionId: string; optionId: string }) =>
    request('/votes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  sendComment: (payload: { sectionId: string; text: string }) =>
    request('/comments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getResponses: (pin: string, sectionId?: string) =>
    request<{ success: boolean; data: Array<{
      id: string;
      type: 'vote' | 'comment';
      sectionId: string;
      questionId?: string;
      optionId?: string;
      text?: string;
      createdAt: string;
    }> }>(`/responses${sectionId ? `?sectionId=${encodeURIComponent(sectionId)}` : ''}`, {
      headers: {
        'Content-Type': 'application/json',
        'x-responses-pin': pin,
      },
    }),
};
