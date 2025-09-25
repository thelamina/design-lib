import { create } from "storybook/theming/create";

export default create({
  base: "dark",
  brandTitle: "Design System",
  brandUrl: window.location.origin,

  appBg: "#020617",
  barBg: "#020617",
  appPreviewBg: "#020617",
  appContentBg: "#020617",

  // brandImage: 'https://content.churchapps.org/40/settings/logoDark.png',
  // brandImage: 'https://content.churchapps.org/40/settings/logoLight.png',

  brandTarget: "_self",
});
