// Helper function to ensure a variable is defined
function getEnvVar(key, defaultValue) {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

// Create configuration object
export const ENV_KEYS = {
  ZENBLOG_BLOG_ID: getEnvVar('ZENBLOG_BLOG_ID'),
};
