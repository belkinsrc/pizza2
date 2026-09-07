function sanitizeCode(raw: string, maxLength: number) {
  return raw.replace(/\D/g, "").slice(0, maxLength);
}

export { sanitizeCode };
