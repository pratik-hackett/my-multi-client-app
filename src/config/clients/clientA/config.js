// src/config/clients/clientA/config.ts
import defaultConfig from '../../default.config';

const clientAConfig = {
  ...defaultConfig,
  companyName: "Client A Industries",
  theme: "blue",
  features: {
    ...defaultConfig.features,
    enableNewDashboard: true,   // Client A gets the new dashboard
    showBetaButton: false,
    customLogo: "/clientA-logo.png"
  }
};

export default clientAConfig;