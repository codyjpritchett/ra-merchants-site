import React, { useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function HeroSection() {
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const [compassLoaded, setCompassLoaded] = useState(false);

  const headline = "We trade in trust before we trade in goods.";
  const words = headline.split(" ");

  // Function to handle smooth scrolling to sections
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Function to handle letter hover
  const handleLetterHover = (wordIndex, letterIndex) => {
    setHoveredLetter(`${wordIndex}-${letterIndex}`);
  };

  // Function to handle mouse leave
  const handleMouseLeave = () => {
    setHoveredLetter(null);
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "left",
        px: { xs: 2, md: 8 },
        overflow: "hidden",
        // Enhanced background with slower animation
        background: `
          linear-gradient(rgba(13, 27, 42, 0.85), rgba(13, 27, 42, 0.9)),
          url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23c89d34' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E"),
          linear-gradient(-45deg, #0D1B2A, #1A2A3A, #9C4421, #C89D34)
        `,
        backgroundSize: "300px 300px, 400% 400%",
        animation:
          "gradientMove 25s ease infinite, textureFloat 30s ease-in-out infinite",
      }}
    >
      {/* Slower Animation Keyframes */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%, 0% 0%; }
            50% { background-position: 100% 50%, 100% 100%; }
            100% { background-position: 0% 50%, 0% 0%; }
          }
          @keyframes textureFloat {
            0%, 100% { background-position: 0% 0%, 0% 50%; }
            50% { background-position: 100% 100%, 100% 50%; }
          }
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes letterGlow {
            0% {
              text-shadow: 0 0 5px rgba(200, 157, 52, 0.5);
              transform: translateY(0) scale(1);
            }
            50% {
              text-shadow: 0 0 20px rgba(200, 157, 52, 0.9),
                         0 0 30px rgba(200, 157, 52, 0.7),
                         0 0 40px rgba(200, 157, 52, 0.4);
              transform: translateY(-2px) scale(1.05);
            }
            100% {
              text-shadow: 0 0 5px rgba(200, 157, 52, 0.5);
              transform: translateY(0) scale(1);
            }
          }
          .letter-hover {
            display: inline-block;
            transition: all 0.3s ease;
            cursor: default;
          }
          .letter-hover:hover {
            animation: letterGlow 0.6s ease forwards;
          }
          .fade-in-up {
            animation: fadeInUp 1.2s ease-out forwards;
          }
          .button-glow {
            position: relative;
            overflow: hidden;
          }
          .button-glow::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.7s;
          }
          .button-glow:hover::before {
            left: 100%;
          }
        `}
      </style>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {/* Premium Letter-by-Letter Headline */}
          <Typography
            variant="h1"
            className="fade-in-up"
            sx={{
              fontWeight: "bold",
              fontFamily: "'Crimson Text', serif",
              mb: 3,
              fontSize: { xs: "2.5rem", md: "4rem" },
              lineHeight: 1.1,
              textAlign: { xs: "center", md: "start" },
              animationDelay: "0.2s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            {words.map((word, wordIndex) => (
              <React.Fragment key={wordIndex}>
                {word.split("").map((letter, letterIndex) => (
                  <span
                    key={`${wordIndex}-${letterIndex}`}
                    className="letter-hover"
                    onMouseEnter={() =>
                      handleLetterHover(wordIndex, letterIndex)
                    }
                    onMouseLeave={handleMouseLeave}
                    style={{
                      display: "inline-block",
                      transition: "all 0.3s ease",
                      transform:
                        hoveredLetter === `${wordIndex}-${letterIndex}`
                          ? "translateY(-2px)"
                          : "translateY(0)",
                      textShadow:
                        hoveredLetter === `${wordIndex}-${letterIndex}`
                          ? "0 0 20px rgba(200, 157, 52, 0.9), 0 0 30px rgba(200, 157, 52, 0.7)"
                          : "none",
                    }}
                  >
                    {letter}
                  </span>
                ))}
                {wordIndex < words.length - 1 && " "}
                {/* Line breaks for the original structure */}
                {wordIndex === 2 && <br />}
                {wordIndex === 5 && <br />}
              </React.Fragment>
            ))}
          </Typography>

          <Typography
            variant="h4"
            className="fade-in-up"
            sx={{
              mb: 4,
              fontSize: { xs: "1rem", md: "1.6rem" },
              opacity: 0.8,
              fontFamily: "'Inter', sans-serif",
              textAlign: { xs: "center", md: "start" },
              fontWeight: 300,
              animationDelay: "0.4s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            Connecting the world under one sun with dignity.
          </Typography>

          <Grid
            container
            spacing={3}
            className="fade-in-up"
            sx={{
              animationDelay: "0.6s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <Grid item>
              <Button
                variant="contained"
                className="button-glow"
                onClick={() => scrollToSection("contact-section")}
                sx={{
                  backgroundColor: "#C89D34",
                  color: "#0D1B2A",
                  scale: { xs: 0.78, md: 1 },
                  px: 5,
                  py: 1.6,
                  mx: { md: 0, xs: 2 },
                  fontWeight: "700",
                  fontSize: { xs: "0.95rem", md: "1.05rem" },
                  borderWidth: 0,
                  position: "relative",
                  boxShadow: "0 12px 30px rgba(200, 157, 52, 0.25)",
                  transition: "all 0.28s ease",
                  "&:hover": {
                    backgroundColor: "#D4AF37",
                    transform: "translateY(-3px)",
                    boxShadow: "0 18px 40px rgba(200,157,52,0.35)",
                  },
                }}
              >
                Connect with Us
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                className="button-glow"
                onClick={() => scrollToSection("profile-section")}
                sx={{
                  borderColor: "#9C4421",
                  color: "#9C4421",
                  scale: { xs: 0.75, md: 1 },
                  px: 6,
                  py: 1.5,
                  mx: { md: 0, xs: 2 },
                  fontWeight: "bold",
                  fontSize: "1.05rem",
                  borderWidth: 2,
                  position: "relative",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#9C4421",
                    color: "white",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 20px rgba(156, 68, 33, 0.3)",
                  },
                }}
              >
                Submit Your Profile
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Slower animated sun element */}
      <Box
        sx={{
          position: "absolute",
          bottom: "20%",
          right: "15%",
          width: "100px",
          height: "100px",
          background:
            "radial-gradient(circle, rgba(200,157,52,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "pulseSun 6s ease-in-out infinite",
          "@keyframes pulseSun": {
            "0%, 100%": { transform: "scale(1)", opacity: 0.3 },
            "50%": { transform: "scale(1.2)", opacity: 0.6 },
          },
        }}
      />

      {/* Additional premium elements */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `
            radial-gradient(circle at 20% 80%, rgba(200, 157, 52, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(156, 68, 33, 0.05) 0%, transparent 50%)
          `,
          pointerEvents: "none",
        }}
      />
    </Box>
  );
}
