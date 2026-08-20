import z from 'zod';
import { SessionSchema } from './schemas';

type TSession = z.infer<typeof SessionSchema>;

export type { TSession };
