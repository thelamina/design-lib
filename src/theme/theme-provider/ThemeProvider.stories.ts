import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThemeProvider } from "./ThemeProvider";

const meta: Meta = {
  component: ThemeProvider,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    theme: {
      colors: {
        primary: "red",
        secondary: "blue",
      },
      spacing: {
        base: 10,
        large: 20,
        medium: 15,
        small: 5,
      },
    },
    // children: <div>Hello world</div>,
  },
} satisfies Meta<typeof ThemeProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
