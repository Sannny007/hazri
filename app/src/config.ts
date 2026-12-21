const DEV_API_URL = "http://10.222.57.224:4100";
const LIVE_API_URL = "https://hazri-api-lme5.onrender.com";

export const API_URL = __DEV__ ? DEV_API_URL : LIVE_API_URL;

export const TARGET_PERCENT = 75;
export const APP_VERSION = "1.0.0";