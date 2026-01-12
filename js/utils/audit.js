export function audit(message) {
  const entry = `[${new Date().toISOString()}] ${message}`;
  console.info(entry);
}
