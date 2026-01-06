import type { Meta, StoryObj } from "@storybook/react";
import { DeepDive } from "./deepdive";

const meta = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The main title of the deep dive section",
    },
    description: {
      control: { type: "text" },
      description: "Optional description text that appears below the title",
    },
    variant: {
      control: { type: "radio" },
      options: ["default", "elevated", "minimal"],
      description: "Visual style variant of the container",
    },
    children: {
      control: { type: "text" },
      description: "Content to display inside the deep dive container",
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;
