import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { AsChild, withAsChild } from "./AsChild";

// Base button component for demonstration
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ children, className = "", ...props }, ref) => (
  <button
    ref={ref}
    {...props}
    className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${className}`}
  >
    {children}
  </button>
));

Button.displayName = "Button";

// Create a button component that can be polymorphic with asChild
const PolymorphicButton = withAsChild(Button);

const meta: Meta = {
  title: "Elements/AsChild",
  component: AsChild,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A utility component that enables polymorphic composition of React components. It allows components to render as different elements while preserving props and event handlers.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: false,
      description: "The React element to render with additional props",
    },
  },
} satisfies Meta<typeof AsChild>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Basic example of using AsChild to render a button's props on a div
 */
export const Basic: Story = {
  name: "Basic Usage",
  render: () => (
    <AsChild>
      <button onClick={() => console.log("Clicked!")}>Click me!</button>
    </AsChild>
  ),
};

/**
 * Example of using withAsChild HOC to make a button polymorphic
 */
export const WithHOC: Story = {
  name: "With HOC Pattern",
  // description: 'Using the withAsChild HOC to make any component polymorphic',
  render: () => (
    <div className="flex flex-col space-y-4">
      {/* Regular button usage */}
      <PolymorphicButton onClick={() => console.log("Regular button clicked!")}>
        Regular Button
      </PolymorphicButton>

      {/* Rendered as a div */}
      <PolymorphicButton asChild onClick={() => console.log("Div clicked!")}>
        <div className="p-4 border rounded hover:bg-gray-50">
          I look like a div but have button props!
        </div>
      </PolymorphicButton>

      {/* Rendered as an anchor */}
      <PolymorphicButton asChild onClick={() => console.log("Link clicked!")}>
        <a href="#" className="text-blue-500 hover:text-blue-700 underline">
          I look like a link but have button props!
        </a>
      </PolymorphicButton>
    </div>
  ),
};

/**
 * Example of composing multiple components with AsChild
 */
export const Composition: Story = {
  name: "Component Composition",

  // description: 'Demonstrating complex component composition patterns',
  render: () => {
    const CustomLink = React.forwardRef<
      HTMLAnchorElement,
      React.AnchorHTMLAttributes<HTMLAnchorElement>
    >(({ children, className = "", ...props }, ref) => (
      <a
        ref={ref}
        {...props}
        className={`text-blue-500 hover:text-blue-700 underline ${className}`}
      >
        {children}
      </a>
    ));
    CustomLink.displayName = "CustomLink";

    const EnhancedLink = withAsChild(CustomLink);

    return (
      <div className="flex flex-col space-y-4">
        <EnhancedLink href="#">Regular Link</EnhancedLink>

        <EnhancedLink asChild href="#">
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            I&apos;m a button with link props!
          </button>
        </EnhancedLink>

        <EnhancedLink asChild href="#">
          <div className="p-4 border rounded hover:bg-gray-50 cursor-pointer">
            I&apos;m a div with link props!
          </div>
        </EnhancedLink>
      </div>
    );
  },
};

/**
 * Example showing event handling with AsChild
 */
export const Events: Story = {
  name: "Event Handling",
  render: () => (
    <div className="flex flex-col space-y-4">
      <AsChild
        onClick={() => console.log("Clicked!")}
        onMouseEnter={() => console.log("Mouse entered")}
        onMouseLeave={() => console.log("Mouse left")}
      >
        <div className="p-4 border rounded hover:bg-gray-50 cursor-pointer">
          Hover over me and click me! (Check console)
        </div>
      </AsChild>

      <PolymorphicButton
        asChild
        onClick={() => console.log("Clicked!")}
        onMouseEnter={() => console.log("Mouse entered")}
        onMouseLeave={() => console.log("Mouse left")}
      >
        <div className="p-4 border rounded hover:bg-gray-50 cursor-pointer">
          I have button events but I&apos;m a div! (Check console)
        </div>
      </PolymorphicButton>
    </div>
  ),
};
