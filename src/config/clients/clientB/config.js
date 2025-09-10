// src/config/clients/clientB/config.ts
import defaultConfig from '../../default.config';

const clientBConfig = {
  ...defaultConfig,
  companyName: "Client B Solutions",
  theme: "green",
  features: {
    ...defaultConfig.features,
    enableNewDashboard: false,
    showBetaButton: true,        // Client B sees beta button
    customLogo: "/clientB-logo.png"
  }
};

export default clientBConfig;