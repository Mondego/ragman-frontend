import { RAGMAN_BACKEND_HOST } from '../app/const';

// The browser cannot always reach the backend, so this server passes feedback on
export const forwardFeedback = async (req: Request, path: string) => {
  try {
    const response = await fetch(`${RAGMAN_BACKEND_HOST}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: await req.text(),
    });
    return new Response(await response.text(), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response('Error', { status: 502 });
  }
};
