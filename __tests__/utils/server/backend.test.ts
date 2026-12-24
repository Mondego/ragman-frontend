import { RagmanBackendStream } from '@/utils/server';
import { forwardFeedback } from '@/utils/server/feedback';

import { afterEach, describe, expect, it, vi } from 'vitest';

const message = { role: 'user', content: 'hi', rating: 'none' } as const;
const event = (content: string | null, finish_reason: string | null = null) =>
  `data: ${JSON.stringify({ role: 'assistant', content, finish_reason })}\n\n`;

const mockBackend = (response: Response) => {
  const fetchMock = vi.fn(
    async (_url: string, _init?: RequestInit) => response,
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

const reply = async () =>
  new Response(await RagmanBackendStream(message, 0, 'c1', 'a1')).text();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('RagmanBackendStream', () => {
  it('joins the streamed words', async () => {
    mockBackend(
      new Response(event('') + event('Hello') + event(' 😎') + event('', 'stop')),
    );
    expect(await reply()).toBe('Hello 😎');
  });

  it('skips empty content', async () => {
    mockBackend(new Response(event(null) + event('ok') + event('', 'stop')));
    expect(await reply()).toBe('ok');
  });

  it('ends when the backend stops without a finish reason', async () => {
    mockBackend(new Response(event('cut')));
    expect(await reply()).toBe('cut');
  });

  it('reports a backend error', async () => {
    mockBackend(new Response('{}', { status: 404 }));
    await expect(reply()).rejects.toThrow('404');
  });
});

describe('forwardFeedback', () => {
  it('sends the body to the backend', async () => {
    const fetchMock = mockBackend(new Response('{"success":true}'));
    const body = JSON.stringify({ conversationId: 'c1', feedback: 'positive' });
    const response = await forwardFeedback(
      new Request('http://ui/api/feedback', { method: 'POST', body }),
      '/api/feedback',
    );
    expect(response.status).toBe(200);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/api\/feedback$/);
    expect(fetchMock.mock.calls[0][1]?.body).toBe(body);
  });

  it('answers 502 when the backend is down', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('down');
      }),
    );
    const request = new Request('http://ui/x', { method: 'POST', body: '{}' });
    expect((await forwardFeedback(request, '/x')).status).toBe(502);
  });
});
