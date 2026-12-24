import { forwardFeedback } from '@/utils/server/feedback';

export const POST = (req: Request) => forwardFeedback(req, '/api/feedback-detail');
