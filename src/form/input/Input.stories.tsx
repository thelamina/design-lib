import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "radio",
      options: ["small", "medium", "large"],
    },
    error: {
      control: "text",
    },
    required: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter text",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    type: "email",
  },
};

export const Required: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    required: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Password",
    type: "password",
    helperText: "Must be at least 8 characters long",
    placeholder: "Enter password",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    type: "email",
    error: "Invalid email address",
    helperText: "Please enter a valid email address",
    placeholder: "Enter email",
    value: "invalid-email",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Input size="small" placeholder="Small input" />
      <Input size="medium" placeholder="Medium input" />
      <Input size="large" placeholder="Large input" />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "This input is disabled",
    disabled: true,
  },
};
