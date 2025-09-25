import * as React from "react";
import { cn } from "../../utils";
import { AsChild } from "../asChild";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  children: React.ReactNode;
  size?: "small" | "medium" | "large";
  variant?: "primary" | "secondary";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      className,
      disabled,
      size = "medium",
      variant = "primary",
      asChild,
      type = "button",
      ...props
    },
    ref,
  ) {
    const baseClasses =
      "inline-flex items-center justify-center rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50";

    const sizeClasses = {
      small: "h-8 px-3 text-xs",
      medium: "h-10 px-4 text-sm",
      large: "h-12 px-6 text-base",
    };

    const variantClasses = {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "border border-gray-300 bg-transparent hover:bg-gray-50",
    };

    const buttonProps = {
      type,
      className: cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        className,
      ),
      disabled,
      ref,
      ...props,
    };

    if (asChild) {
      return <AsChild {...buttonProps}>{children}</AsChild>;
    }

    return <button {...buttonProps}>{children}</button>;
  },
);

Button.displayName = "Button";
