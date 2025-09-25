import React from "react";

/**
 * Props for components with children
 */
interface ChildProps {
  children: React.ReactElement;
  [key: string]: unknown;
}

/**
 * A utility component that clones a child element with additional props
 */
export const AsChild = React.forwardRef<unknown, ChildProps>(function AsChild(
  { children, ...props },
  ref,
) {
  if (!React.isValidElement(children)) {
    if (typeof window !== "undefined") {
      console.warn(
        "[AsChild] expects a single valid React element as children",
      );
    }
    return null;
  }

  const childProps = {
    ...props,
    ref,
  };

  return React.cloneElement(children, childProps);
});

AsChild.displayName = "AsChild";

/**
 * Props for components that can be rendered as children
 */
export type WithAsChildProps<P> = P & {
  /** Whether to render the child directly */
  asChild?: boolean;
  /** The child element */
  children: React.ReactElement;
};

/**
 * HOC that adds asChild capability to a component.
 * When asChild is true, renders the child directly with props.
 * Otherwise, renders the default component with props.
 */
export function withAsChild<P extends ChildProps>(
  Component: React.ComponentType<P>,
) {
  return React.forwardRef<unknown, WithAsChildProps<P>>(
    function WithAsChildComponent({ asChild, children, ...props }, ref) {
      if (!React.isValidElement(children)) {
        if (typeof window !== "undefined") {
          console.warn(
            "[withAsChild] expects a single valid React element as children",
          );
        }
        return null;
      }

      if (asChild) {
        return (
          <AsChild {...props} ref={ref}>
            {children}
          </AsChild>
        );
      }

      return (
        <Component {...(props as unknown as P)} ref={ref}>
          {children}
        </Component>
      );
    },
  );
}
