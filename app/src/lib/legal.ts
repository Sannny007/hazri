export type Section = { heading?: string; text: string };

export const LICENSE_SECTIONS: Section[] = [
  { heading: "MIT License", text: "Copyright (c) 2026 Sanny Kumar Sharma" },
  {
    text: 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  },
  {
    text: "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
  },
  {
    text: 'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
  },
];

export const PRIVACY_SECTIONS: Section[] = [
  {
    heading: "What Hazri stores",
    text: "Your name, your email address, your password (kept only as a one-way scrambled form that nobody can read back), and the attendance marks you make.",
  },
  {
    heading: "Where it is stored",
    text: "On your phone, and on a server and database run by the developer so that your marks are backed up and can be restored on a new phone.",
  },
  {
    heading: "What Hazri does not do",
    text: "No ads. No analytics. No tracking. Your data is not sold or shared. Reminders are planned on your phone and nothing about them is sent anywhere.",
  },
  {
    heading: "Updates",
    text: "The app asks Expo's update service whether a new version of the app is available. This is how new features reach you without reinstalling.",
  },
  {
    heading: "Your control",
    text: "You can delete a finished semester's days, or delete your whole account from Settings. Deleting your account removes your profile and every attendance mark from the server.",
  },
  {
    heading: "Questions",
    text: "Open an issue on the project's GitHub page (see About).",
  },
];

export const HOW_SECTIONS: Section[] = [
  {
    heading: "Your percentage",
    text: "Present counts as 1 and Half day counts as 0.5. Absent counts as 0. Holiday and Leave are not counted at all. Percentage = attended days divided by class days, where class days = present + absent + half day.",
  },
  {
    heading: "Semester",
    text: "Only the days between your semester's start and end date count. Set them in Settings. Sundays inside that time become holidays by themselves, but never future Sundays. Mark a Sunday yourself if you had class.",
  },
  {
    heading: "Marking days",
    text: "Tap a date in the calendar to set its status. You can change any past day. Days that have not come yet are faded and cannot be marked.",
  },
  {
    heading: "Planner",
    text: "Shows how many class days you can skip and still stay at or above your target, or how many you must attend in a row to get back. 'What if' shows your percentage if you skip or attend the next few days. Class days left are an estimate (Monday to Saturday).",
  },
  {
    heading: "Works offline",
    text: "Everything you mark is saved on your phone first and sent to the server in the background. If you are offline it is sent later.",
  },
];