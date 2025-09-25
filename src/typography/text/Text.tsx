import React from "react";

export type TextSize =
  | "xs"
  | "sm"
  | "base"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl";
export type TextVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error";

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize;
  variant?: TextVariant;
  children?: React.ReactNode;
  className?: string;
}

const sizeStyles: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
};

const variantStyles: Record<TextVariant, string> = {
  default: "text-gray-900",
  primary: "text-blue-600",
  secondary: "text-gray-600",
  success: "text-green-600",
  warning: "text-yellow-600",
  error: "text-red-600",
};

export const Text: React.FC<TextProps> = ({
  size = "base",
  variant = "default",
  children,
  className = "",
  ...props
}) => {
  const classes =
    `${sizeStyles[size]} ${variantStyles[variant]} ${className}`.trim();

  return (
    <p className={classes} {...props}>
      {children}
    </p>
  );
};

Text.displayName = "Text";
