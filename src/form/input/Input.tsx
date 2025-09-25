import React, { forwardRef } from "react";
import { cn } from "../../utils";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Additional CSS classes to apply */
  className?: string;
  /** Error state of the input */
  error?: string;
  /** Helper text to display below the input */
  helperText?: string;
  /** Label text for the input */
  label?: string;
  /** Whether the input is required */
  required?: boolean;
  /** Size variant of the input */
  size?: "small" | "medium" | "large";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      error,
      helperText,
      label,
      required = false,
      size = "medium",
      ...props
    },
    ref,
  ) => {
    const inputClasses = cn(
      "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2",
      {
        "border-gray-300 focus:border-blue-500 focus:ring-blue-500": !error,
        "border-red-500 focus:border-red-500 focus:ring-red-500": error,
        "text-sm h-9": size === "small",
        "text-base h-10": size === "medium",
        "text-lg h-11": size === "large",
      },
      className,
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1 text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <input ref={ref} className={inputClasses} {...props} />
        {helperText && (
          <p
            className={cn("mt-1 text-sm", {
              "text-gray-500": !error,
              "text-red-500": error,
            })}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
