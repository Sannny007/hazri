const DEV_API_URL = "http://10.222.57.224:4100";
const LIVE_API_URL = "https://hazri-api-lme5.onrender.com";

export const API_URL = __DEV__ ? DEV_API_URL : LIVE_API_URL;
export const AUTO_DELETE_AFTER_DAYS: number | null = 30;
export const APP_VERSION = "1.1.0";
export const REPO_URL = "https://github.com/Sannny007/hazri";

// The WEB client ID from Google Cloud (it ends with .apps.googleusercontent.com). It is not a secret.
export const GOOGLE_WEB_CLIENT_ID = "829591721406-vttd7tqj1hahsghrrsj57d5s1nrb28s7.apps.googleusercontent.com"