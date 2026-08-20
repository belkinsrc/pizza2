import crypto from 'crypto';

const generateToken = () => crypto.randomUUID();

export { generateToken };
