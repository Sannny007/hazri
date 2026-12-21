// While developing (Expo Go on your PC): your PC's Wi-Fi address.
// In the installed app: the live server (you get this address in Part 2, Step 9).
const DEV_API_URL = "http://10.222.57.224:4100";
const LIVE_API_URL = "https://hazri-api.onrender.com"; // replace with YOUR Render address later

export const API_URL = __DEV__ ? DEV_API_URL : LIVE_API_URL;

export const TARGET_PERCENT = 75;
export const APP_VERSION = "1.0.0";