// src/config/index.ts
const CLIENT = process.env.REACT_APP_CLIENT || 'default';

let config;

try {
  if (CLIENT === 'default') {
    config = require('./default.config').default;
  } else {
    config = require(`./clients/${CLIENT}/config`).default;
  }
} catch (e) {
  console.warn(`Config for client "${CLIENT}" not found. Falling back to default.`);
  config = require('./default.config').default;
}

export default config;