export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const API_VERSION = 'v1';

const apiPath = `${API_BASE_URL}/api/${API_VERSION}`;

export const API_ROUTES = {
  DASHBOARD: `${apiPath}/dashboard`,
  FASTING: {
    STATS: `${apiPath}/fasting/stats`,
    PROTOCOLS: `${apiPath}/fasting/protocols`,
    START: `${apiPath}/fasting/start`,
    END: `${apiPath}/fasting/end`,
  },
  GYM: {
    STATS: `${apiPath}/gym/stats`,
    LOG: `${apiPath}/gym/log`,
  },
  MEDITATION: {
    STATS: `${apiPath}/meditation/stats`,
    START: `${apiPath}/meditation/start`,
    END: `${apiPath}/meditation/end`,
  },
  RETENTION: {
    STATS: `${apiPath}/retention/stats`,
    START: `${apiPath}/retention/start`,
    RESET: `${apiPath}/retention/reset`,
  },
  READING: {
    STATS: `${apiPath}/reading/stats`,
    LOG: `${apiPath}/reading/log`,
  },
  HEALTH: `${API_BASE_URL}/health`,
} as const;
