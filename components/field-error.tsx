export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-orange-400 mt-1">{message}</p>;
}
