"use client";
import React, { useState, useEffect } from "react";
import Hero from "../components/heroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/contactSection";
import About from "@/components/aboutSection";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "../styles/theme";
import { Box, Fade } from "@mui/material";
import LoadingScreen from "@/components/LoadingScreen"; // Import the premium loading screen

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Reset scroll to top on reload
    window.scrollTo(0, 0);

    // Check if this is a fresh load or navigation
    const isFreshLoad = performance.navigation.type === 0 || performance.navigation.type === 1;
    
    if (isFreshLoad) {
      // Show splash screen for fresh loads
      setLoading(true);
      
      // Set a timer to match the LoadingScreen's duration (4.5 seconds)
      const timer = setTimeout(() => {
        setLoading(false);
        
        // Additional delay to ensure smooth transition
        setTimeout(() => {
          setShowContent(true);
        }, 500);
      }, 4500);

      return () => clearTimeout(timer);
    } else {
      // For client-side navigation, don't show splash screen
      setLoading(false);
      setShowContent(true);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Use the premium LoadingScreen component */}
      <LoadingScreen>
        {/* Content that appears after loading */}
        <Fade in={showContent} timeout={800}>
          <Box sx={{ opacity: showContent ? 1 : 0, transition: "opacity 0.8s ease-in-out" }}>
            <Navbar />
            <Hero />
            <About />
            <Contact />
            <Footer />
          </Box>
        </Fade>
      </LoadingScreen>
    </ThemeProvider>
  );
}