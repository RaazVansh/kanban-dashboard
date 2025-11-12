import "../src/styles/globals.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    a11y: { disable: false }
  }
};

export default preview;
