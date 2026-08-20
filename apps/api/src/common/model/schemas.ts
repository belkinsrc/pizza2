import z from 'zod';

const SessionSchema = z.object({ userId: z.string() });

export { SessionSchema };
