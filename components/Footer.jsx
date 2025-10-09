import React from "react";
import { Box, Grid, Typography, Link, IconButton } from "@mui/material";
import { Facebook, Instagram, LinkedIn } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: (theme) =>
          `linear-gradient(90deg, ${theme.palette.background.default} 0%, #111 100%)`,
        color: "white",
        py: 4,
        px: { xs: 2, md: 6 },
      }}
    >
      <Grid container spacing={4} justifyContent="space-between">
        {/* Left: Logo + Mission */}
        <Grid item size={{xs:12,md:6}} textAlign={'center'}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              letterSpacing: "1px",
              mb: 1,
              color: (theme) => theme.palette.primary.main,
            }}
          >
            Ra Merchants
          </Typography>
          <Typography variant="body2" textAlign={'center'} sx={{ lineHeight: 1.8 }}>
            Our Mission: We exist to bring people together through honest trade
            and lasting partnerships.
          </Typography>
        </Grid>

        {/* Right: Contact + Socials */}
        <Grid item size={{xs:12,md:6}} textAlign={'center'}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            Get in Touch
          </Typography>
          <Typography variant="body2">
            Email: <a href="mailto:cody@ramerchants.com" style={{ color: 'inherit', textDecoration: 'underline' }}>cody@ramerchants.com</a>
          </Typography>
          <Typography variant="body2">Phone: +18013614407</Typography>
          <Box sx={{ mt: 1 }}>
            <IconButton color="inherit" href="https://facebook.com">
              <Facebook />
            </IconButton>
            <IconButton color="inherit" href="https://instagram.com">
              <Instagram />
            </IconButton>
            <IconButton color="inherit" href="https://linkedin.com">
              <LinkedIn />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom copyright */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          mt: 3,
          pt: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          © 2025 RA MERCHANTS. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
