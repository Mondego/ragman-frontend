import { Message } from '@/types/chat';

import { RAGMAN_BACKEND_HOST } from '../app/const';

import {
  EventSourceMessage,
  createParser,
} from 'eventsource-parser';

export class RagmanBackendError extends Error {
  type: string;
  param: string;
  code: string;

  constructor(message: string, type: string, param: string, code: string) {
    super(message);
    this.name = 'RagmanBackendError';
    this.type = type;
    this.param = param;
    this.code = code;
  }
}

export const RagmanBackendStream = async (
  message: Message,
  position: number,
  cid: string,
  aid: string,
) => {

  let url = `${RAGMAN_BACKEND_HOST}/chat`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify({
      message: message,
      position: position,
      cid: cid,
      aid: aid,
      stream: true,
    }),
  });

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  if (res.status !== 200) {
    const result = await res.json().catch(() => ({}));
    if (result.error) {
      throw new RagmanBackendError(
        result.error.message,
        result.error.type,
        result.error.param,
        result.error.code,
      );
    } else {
      throw new Error(
        `Ragman Backend returned an error: ${res.status} ${res.statusText}`,
      );
    }
  }

  const stream = new ReadableStream({
    async start(controller) {
      let closed = false;
      const onEvent = (event: EventSourceMessage) => {
        if (!closed) {
          const data = event.data;

          try {
            const json = JSON.parse(data);
            if (json.finish_reason != null) {
              closed = true;
              controller.close();
              return;
            }
            const text = json.content ?? '';
            const queue = encoder.encode(text);
            controller.enqueue(queue);
          } catch (e) {
            closed = true;
            controller.error(e);
          }
        }
      };

      const parser = createParser({ onEvent });

      for await (const chunk of res.body as any) {
        parser.feed(decoder.decode(chunk, { stream: true }));
      }

      // The backend stopped without a finish reason
      if (!closed) controller.close();
    },
  });

  return stream;
};
