import { addons } from "storybook/manager-api";
import theme from "./mytheme";

addons.setConfig({
  panelPosition: "right",
  theme,
  toolbar: {
    title: { hidden: true },
    zoom: { hidden: true },
    zoomAndPan: { hidden: true },
  },
});
