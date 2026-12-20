export const palette = { brand: "#FF5C35", ink: "#1D1F3D", paper: "#F2EDE3" };

export const statusColors = {
  present: "#34C759",
  absent: "#FF453A",
  halfday: "#32ADE6",
  holiday: "#FF9F0A",
  leave: "#AF52DE",
};

export const backdropColors = {
  light: {
    gradient: ["#D7E6F2", "#E6EEF4", "#F3F0EB"] as const,
    orbs: [
      {
        color: "#FFFFFF",
        opacity: 0.95,
        size: 460,
        top: -120,
        left: -140,
        drift: 34,
        duration: 10000,
      },
      {
        color: "#9CC4E6",
        opacity: 0.55,
        size: 380,
        top: 180,
        left: 150,
        drift: 28,
        duration: 12000,
      },
      {
        color: "#FFFFFF",
        opacity: 0.9,
        size: 420,
        top: 420,
        left: -160,
        drift: 30,
        duration: 14000,
      },
      {
        color: "#FFD3BD",
        opacity: 0.6,
        size: 360,
        top: 640,
        left: 120,
        drift: 24,
        duration: 11000,
      },
    ],
  },
  dark: {
    gradient: ["#0A1024", "#111A33", "#1A2447"] as const,
    orbs: [
      {
        color: "#3E6BFF",
        opacity: 0.4,
        size: 440,
        top: -120,
        left: -140,
        drift: 34,
        duration: 10000,
      },
      {
        color: "#FF5C35",
        opacity: 0.22,
        size: 340,
        top: 200,
        left: 170,
        drift: 28,
        duration: 12000,
      },
      {
        color: "#7A4DFF",
        opacity: 0.32,
        size: 420,
        top: 430,
        left: -160,
        drift: 30,
        duration: 14000,
      },
      {
        color: "#2FC4FF",
        opacity: 0.2,
        size: 340,
        top: 650,
        left: 130,
        drift: 24,
        duration: 11000,
      },
    ],
  },
};
