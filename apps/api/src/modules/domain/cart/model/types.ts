import { Prisma } from '../../../../../generated/prisma/client';
import { cartSelect } from './consts';

type TCartRaw = Prisma.CartGetPayload<{ select: typeof cartSelect }>;

export type { TCartRaw };
