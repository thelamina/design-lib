import React from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingSize = "4xl" | "3xl" | "2xl" | "xl" | "lg" | "md" | "sm";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children: React.ReactNode;
}

export const Heading = ({
  level = "h1",
  size = "2xl",
  className,
  children,
  ...props
}: HeadingProps) => {
  const Component = level;

  const classes = ["heading", `heading--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
};

Heading.displayName = "Heading";
