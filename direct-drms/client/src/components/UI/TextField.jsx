import { useId } from "react";

export default function TextField({
  label,
  required = false,
  error,
  rightSlot,
  className = "",
  inputClassName = "",
  ...inputProps
}) {
  const id = useId();

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-3.5 block text-xl font-medium text-label"
      >
        {label}
        {required && (
          <span className="ml-1 text-required" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="group relative">
        <input
          id={id}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`h-14.5 w-full rounded-lg border border-field-border bg-field px-8 text-xl font-medium text-navy-section placeholder:text-[#6b6e72] focus:border-field-focus focus:shadow-[0_0_0_0.5px_var(--color-field-focus)] focus:outline-none ${inputClassName}`}
          {...inputProps}
        />
        {rightSlot}
      </div>

      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-base font-medium text-required"
        >
          {error}
        </p>
      )}
    </div>
  );
}
