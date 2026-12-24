// Read on the server only
export const RAGMAN_BACKEND_HOST =
  process.env.RAGMAN_BACKEND_HOST || 'http://127.0.0.1:5000';

export const APP_NAME = process.env.NEXT_PUBLIC_NAME || 'RAGMan';

export const DISCLAIMER = process.env.NEXT_PUBLIC_DISCLAIMER || '';

export const NEXT_PUBLIC_MAX_LENGTH = parseInt(
  process.env.NEXT_PUBLIC_MAX_LENGTH || '1000',
);

export const NEXT_PUBLIC_COMMENT_MAX_LENGTH = parseInt(
  process.env.NEXT_PUBLIC_COMMENT_MAX_LENGTH || '1000',
);
