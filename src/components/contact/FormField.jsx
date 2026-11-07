export function FormField({
  name,
  label,
  placeholder,
  type = "text",
  multiline = false,
  value,
  error,
  onChange,
}) {
  const Control = multiline ? "textarea" : "input";

  return (
    <div className="flex flex-col gap-4 md:gap-6 w-full border-2 border-solid border-pollar-night-nord3 p-2 md:p-4 rounded-lg">
      <label
        htmlFor={name}
        className="bg-aurora-nord13 px-2 py-1 md:px-4 md:py-2 font-semibold font-jetbrains-mono rounded-md md:text-lg"
      >
        {label}
      </label>
      <Control
        {...(multiline ? { rows: "5" } : { type })}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`text-sm md:text-base font-jetbrains-mono focus:outline-none focus:bg-frost-nord8/35 rounded-md p-2 md:p-4 ${error ? "bg-aurora-nord11/20" : "bg-snow-storm-nord4/50"}`}
        placeholder={placeholder}
      />
      {error && (
        <span className="p-1 md:p-2 text-sm md:text-base text-aurora-nord11 font-cascadia-code">
          {error}
        </span>
      )}
    </div>
  );
}
