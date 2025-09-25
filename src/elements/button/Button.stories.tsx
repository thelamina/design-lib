import type { Meta } from "@storybook/react-vite";
import { Button } from "./Button";

/**
 * The Button component is a fundamental UI element for triggering actions or events.
 * It supports different variants, sizes, and states to accommodate various use cases
 * across the application.
 *
 * ## Usage
 * ```tsx
 * import { Button } from '@church/design-lib';
 *
 * function MyComponent() {
 *   return (
 *     <Button variant="primary" size="medium">
 *       Click me
 *     </Button>
 *   );
 * }
 * ```
 */
const meta = {
  title: "Elements/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile button component that follows the design system specifications.",
      },
    },
  },
  tags: ["autodocs"],
  args: {
    children: "Button",
  },
  argTypes: {
    variant: {
      description: "The visual style of the button",
      control: "select",
      options: ["primary", "secondary"],
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "primary" },
      },
    },
    size: {
      description: "The size of the button",
      control: "select",
      options: ["small", "medium", "large"],
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "medium" },
      },
    },
    type: {
      description: "The type of button",
      control: "select",
      options: ["button", "submit", "reset"],
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "button" },
      },
    },
    disabled: {
      description: "Whether the button is disabled",
      control: "boolean",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    asChild: {
      description:
        "Whether to render the child element directly with button props",
      control: "boolean",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    className: {
      description: "Additional CSS classes to apply to the button",
      control: "text",
      table: {
        type: { summary: "string" },
      },
    },
    children: {
      description: "The content to display inside the button",
      control: "text",
      table: {
        type: { summary: "ReactNode" },
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

/**
 * Different button variants for different purposes
 */
export const Variants = {
  render: () => (
    <div className="flex gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Buttons come in different variants to indicate different levels of importance.",
      },
    },
  },
};

/**
 * Different button sizes for different contexts
 */
export const Sizes = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Buttons come in three sizes to accommodate different use cases and contexts.",
      },
    },
  },
};

/**
 * Additional button states and customization options
 */
export const States = {
  render: () => (
    <div className="flex gap-4">
      <Button disabled>Disabled</Button>
      <Button className="bg-green-600 hover:bg-green-700">Custom Style</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Buttons can be disabled or customized with additional classes.",
      },
    },
  },
};

/**
 * Polymorphic button examples using asChild
 */
export const Polymorphic = {
  render: () => (
    <div className="flex gap-4">
      <Button asChild>
        <a href="https://example.com">Link Button</a>
      </Button>
      <Button asChild variant="secondary">
        <label htmlFor="file-input">Upload File</label>
      </Button>
      <Button asChild>
        <div role="button">Custom Element</div>
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "The Button component can be rendered as any HTML element while maintaining its styles and behavior using the asChild prop.",
      },
    },
  },
};
