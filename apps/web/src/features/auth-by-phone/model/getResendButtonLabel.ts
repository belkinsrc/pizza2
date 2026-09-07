function getResendButtonLabel(remainingSeconds: number) {
  if (remainingSeconds > 0) {
    return `Запросить код — через ${remainingSeconds} сек.`;
  }

  return "Запросить код";
}

export { getResendButtonLabel };
