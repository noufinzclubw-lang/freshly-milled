export function Field({ id, label, error, optional, children, className = "" }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}{optional && <span className="font-normal"> (optional)</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 font-semibold text-chilli">{error}</p>}
    </div>
  );
}
export const aria = (id: string, error?: string) => ({ id, className: "field", "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined });
