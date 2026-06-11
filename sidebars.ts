import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docs: [
    "overview",

    {
      type: "category",
      label: "Getting Started",
      items: [
        "getting-started/introduction",
        "getting-started/business-verification",
        "getting-started/integration-overview",
        "getting-started/sandbox-tools",
        "getting-started/libraries",
      ],
    },

    {
      type: "category",
      label: "Authentication",
      items: [
        "authentication/asymmetric-snap",
        "authentication/symmetric-snap",
        "authentication/open-api",
      ],
    },

    {
      type: "category",
      label: "DANA Widget",
      items: [
        "widget/binding",
        "widget/non-binding",
        "widget/redirect-payment",
      ],
    },

    {
      type: "category",
      label: "Disbursement",
      items: ["disbursement/balance"],
    },
  ],
};

export default sidebars;
