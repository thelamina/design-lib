import type { Meta, StoryObj } from "@storybook/react-vite";
import { Heading } from "./Heading";

const meta: Meta<typeof Heading> = {
  title: "Typography/Heading",
  component: Heading,
  tags: ["autodocs"],
  argTypes: {
    level: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
      description: "HTML heading level",
    },
    size: {
      control: "select",
      options: ["4xl", "3xl", "2xl", "xl", "lg", "md", "sm"],
      description: "Visual size of the heading",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  args: {
    level: "h1",
    size: "2xl",
    children: "Default Heading",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Heading size="4xl">Heading 4xl Size</Heading>
      <Heading size="3xl">Heading 3xl Size</Heading>
      <Heading size="2xl">Heading 2xl Size</Heading>
      <Heading size="xl">Heading xl Size</Heading>
      <Heading size="lg">Heading lg Size</Heading>
      <Heading size="md">Heading md Size</Heading>
      <Heading size="sm">Heading sm Size</Heading>
    </div>
  ),
};

export const AllLevels: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Heading level="h1">Heading Level 1</Heading>
      <Heading level="h2">Heading Level 2</Heading>
      <Heading level="h3">Heading Level 3</Heading>
      <Heading level="h4">Heading Level 4</Heading>
      <Heading level="h5">Heading Level 5</Heading>
      <Heading level="h6">Heading Level 6</Heading>
    </div>
  ),
};

export const CustomStyling: Story = {
  args: {
    level: "h1",
    size: "2xl",
    children: "Custom Styled Heading",
    style: {
      color: "blue",
      textDecoration: "underline",
      fontStyle: "italic",
    },
  },
};
