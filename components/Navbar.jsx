import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={4} // Now this will work with your theme
      sx={{
        background: "linear-gradient(90deg, #0D1B2A 0%, #1A2F4B 100%)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(200, 157, 52, 0.3)",
      }}
    >
      <Toolbar
        sx={{
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          display: "flex",
          justifyContent: "flex-start",
          py: 2,
          px: { xs: 2, md: 4 },
        }}
      >
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Merriweather', serif",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "primary.main",
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Ra Merchants
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}