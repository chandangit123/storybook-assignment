import React from "react";
import { cn } from "../utils/cn";
import { InputFieldAllProps } from "./InputField/types";

const sizeClasses = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-3 text-base",
  lg: "h-12 px-4 text-base",
} as const;

const variantClasses = {
  filled:
    "bg-gray-100 dark:bg-zinc-800 border-transparent focus:ring-2 focus:ring-blue-500",
  outlined:
    "bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500",
  ghost:
    "bg-transparent border border-transparent focus:ring-2 focus:ring-blue-500",
} as const;

export const InputField: React.FC<InputFieldAllProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  id,
  name,
  type = "text",
  loading,
  clearable,
  className,
}) => {
  const inputId = React.useId();
  const finalId = id ?? inputId;
  const describedById = helperText && !invalid ? `${finalId}-desc` : undefined;
  const errorId = invalid && errorMessage ? `${finalId}-err` : undefined;

  const showRightSlot = Boolean(
    loading || (clearable && value) || type === "password"
  );
  const [showPassword, setShowPassword] = React.useState(false);

  const onClear = () => {
    if (!onChange) return;
    const target = { value: "" } as unknown as EventTarget &
      HTMLInputElement;
    const event = { target } as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={finalId}
          className="mb-1 block text-sm font-medium text-gray-800 dark:text-zinc-200"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={finalId}
          name={name}
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={cn(describedById, errorId) || undefined}
          className={cn(
            "w-full rounded-md outline-none transition disabled:cursor-not-allowed disabled:opacity-50",
            "placeholder:text-gray-400 dark:placeholder:text-zinc-500",
            sizeClasses[size],
            variantClasses[variant],
            invalid && "border-red-500 focus:ring-red-500",
            showRightSlot && "pr-10",
            className
          )}
        />

        {/* Loading spinner (decorative, non-clickable) */}
        {loading && (
          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
            <svg
              className="h-4 w-4 animate-spin text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4A4 4 0 008 12H4z"
              />
            </svg>
          </div>
        )}

        {/* Clear + Password toggles (interactive) */}
        <div className="absolute inset-y-0 right-2 flex items-center gap-2">
          {clearable && !!value && !disabled && (
            <button
              type="button"
              aria-label="Clear input"
              onClick={onClear}
              className="rounded p-1 text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              ✕
            </button>
          )}

          {type === "password" && !disabled && (
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((s) => !s)}
              className="rounded p-1 text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          )}
        </div>
      </div>

      {helperText && !invalid && (
        <p
          id={describedById}
          className="mt-1 text-xs text-gray-500 dark:text-zinc-400"
        >
          {helperText}
        </p>
      )}

      {invalid && errorMessage && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
};
