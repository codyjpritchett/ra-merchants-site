import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#C89D34", // Gold
    },
    background: {
      default: "#0D1B2A", // Deep Navy
      paper: "#FAF9F6", // Parchment
    },
    secondary: {
      main: "#9C4421", // Burnt Orange
    },
    text: {
      primary: "#222222", // Charcoal
      secondary: "#FFFFFF",
    },
  },
  typography: {
    fontFamily:
      "var(--font-sans), system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    h1: {
      fontFamily: "var(--font-serif), 'Merriweather', serif",
      fontWeight: 700,
      fontSize: "3rem",
    },
    h2: {
      fontFamily: "var(--font-serif), 'Merriweather', serif",
      fontWeight: 700,
      fontSize: "2.25rem",
    },
    h3: {
      fontFamily: "var(--font-serif), 'Merriweather', serif",
      fontWeight: 700,
      fontSize: "1.75rem",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "0.875rem",
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    "none",
    "0px 4px 12px rgba(0,0,0,0.15)",
    "0px 6px 20px rgba(0,0,0,0.2)",
    "0px 8px 24px rgba(0,0,0,0.25)",
    "0px 10px 28px rgba(0,0,0,0.3)",
    "0px 12px 32px rgba(0,0,0,0.35)",
    "0px 14px 36px rgba(0,0,0,0.4)",
    "0px 16px 40px rgba(0,0,0,0.45)",
    "0px 18px 44px rgba(0,0,0,0.5)",
    "0px 20px 48px rgba(0,0,0,0.55)",
    "0px 22px 52px rgba(0,0,0,0.6)",
    "0px 24px 56px rgba(0,0,0,0.65)",
    "0px 26px 60px rgba(0,0,0,0.7)",
    "0px 28px 64px rgba(0,0,0,0.75)",
    "0px 30px 68px rgba(0,0,0,0.8)",
    "0px 32px 72px rgba(0,0,0,0.85)",
    "0px 34px 76px rgba(0,0,0,0.9)",
    "0px 36px 80px rgba(0,0,0,0.95)",
    "0px 38px 84px rgba(0,0,0,1)",
    "0px 40px 88px rgba(0,0,0,1)",
    "0px 42px 92px rgba(0,0,0,1)",
    "0px 44px 96px rgba(0,0,0,1)",
    "0px 46px 100px rgba(0,0,0,1)",
    "0px 48px 104px rgba(0,0,0,1)",
    "0px 50px 108px rgba(0,0,0,1)",
  ],
});

export default theme;
