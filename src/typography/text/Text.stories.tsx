import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "./Text";

const meta = {
  title: "Typography/Text",
  component: Text,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl"],
      description: "Controls the size of the text",
    },
    variant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "success",
        "warning",
        "error",
      ],
      description: "Controls the color variant of the text",
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "This is a default text",
    size: "base",
    variant: "default",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Text size="4xl">Text 4XL Size</Text>
      <Text size="3xl">Text 3XL Size</Text>
      <Text size="2xl">Text 2XL Size</Text>
      <Text size="xl">Text XL Size</Text>
      <Text size="lg">Text LG Size</Text>
      <Text size="base">Text Base Size</Text>
      <Text size="sm">Text SM Size</Text>
      <Text size="xs">Text XS Size</Text>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <Text variant="default">Default Text</Text>
      <Text variant="primary">Primary Text</Text>
      <Text variant="secondary">Secondary Text</Text>
      <Text variant="success">Success Text</Text>
      <Text variant="warning">Warning Text</Text>
      <Text variant="error">Error Text</Text>
    </div>
  ),
};

export const CustomStyling: Story = {
  args: {
    children: "Custom styled text",
    size: "xl",
    variant: "primary",
    className: "font-bold italic underline",
  },
};
