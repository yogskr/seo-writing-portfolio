export function FormField({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  multiline = false,
  value,
  error,
  onChange,
}) {
  const Control = multiline ? "textarea" : "input";
  const errorId = `${name}-error`;

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      <Control
        {...(multiline ? { rows: "5" } : { type })}
        id={name}
        name={name}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-12 rounded-xl border bg-tile-raised px-4 py-3 placeholder:text-muted ${error ? "border-danger" : "border-line"}`}
        placeholder={placeholder}
      />
      {error && (
        <span id={errorId} className="text-sm text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
