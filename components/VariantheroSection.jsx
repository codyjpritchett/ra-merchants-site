import React, { useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";

export default function HeroSection() {
  const [hoveredLetter, setHoveredLetter] = useState(null);

  const headline = "We trade in trust before we trade in goods.";
  const words = headline.split(" ");

  const handleLetterHover = (wordIndex, letterIndex) => {
    setHoveredLetter(`${wordIndex}-${letterIndex}`);
  };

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
        background: `
          linear-gradient(135deg, #0D1B2A 0%, #1A2A3A 50%, #0D1B2A 100%),
          url("data:image/svg+xml,%3Csvg width='1200' height='800' viewBox='0 0 1200 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='parchment' patternUnits='userSpaceOnUse' width='400' height='400'%3E%3Crect width='400' height='400' fill='%230D1B2A'/%3E%3Cpath d='M0,200 Q100,150 200,200 T400,200' stroke='%23C89D34' stroke-width='0.5' fill='none' opacity='0.1'/%3E%3Cpath d='M50,250 Q150,200 250,250 T450,250' stroke='%23C89D34' stroke-width='0.3' fill='none' opacity='0.08'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23parchment)'/%3E%3Cpath d='M200,400 C400,200 800,600 1000,400' stroke='%23C89D34' stroke-width='2' fill='none' opacity='0.15' stroke-dasharray='5,5'/%3E%3Cpath d='M150,500 C350,300 850,700 1050,500' stroke='%239C4421' stroke-width='1' fill='none' opacity='0.1' stroke-dasharray='8,8'/%3E%3C/svg%3E")
        `,
        backgroundSize: "cover, cover",
        backgroundPosition: "center, center",
        backgroundAttachment: "fixed",
      }}
    >
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(1deg); }
          }
          @keyframes glowPulse {
            0%, 100% { box-shadow: 0 0 20px rgba(200, 157, 52, 0.3); }
            50% { box-shadow: 0 0 40px rgba(200, 157, 52, 0.6); }
          }
          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }
          .premium-text {
            background: linear-gradient(90deg, #C89D34, #E8C878, #C89D34);
            background-size: 200% 100%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: shimmer 3s infinite linear;
          }
          .letter-hover {
            display: inline-block;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            cursor: default;
          }
          .letter-hover:hover {
            transform: translateY(-3px) scale(1.1);
            text-shadow: 0 5px 15px rgba(200, 157, 52, 0.8);
          }
          .fade-in-up {
            animation: fadeInUp 1s ease-out forwards;
          }
        `}
      </style>

      {/* Animated Gold Dust Particles */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `
            radial-gradient(circle at 20% 20%, rgba(200, 157, 52, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(200, 157, 52, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(156, 68, 33, 0.05) 0%, transparent 50%)
          `,
          animation: "float 6s ease-in-out infinite",
        }}
      />

      {/* Premium Compass */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          right: "8%",
          transform: "translateY(-50%)",
          fontSize: "200px",
          color: "#C89D34",
          opacity: 0.25,
          textShadow: `
            0 0 30px rgba(200, 157, 52, 0.6),
            0 0 60px rgba(200, 157, 52, 0.3)
          `,
          animation: "float 8s ease-in-out infinite",
          filter: "drop-shadow(0 0 10px rgba(200, 157, 52, 0.5))",
        }}
      >
        🧭
      </Box>

      {/* Ancient Map Border Elements */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: "2px solid transparent",
          borderImage: "linear-gradient(45deg, #C89D34, #9C4421, #C89D34) 1",
          animation: "glowPulse 4s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {/* Premium Headline with Gold Gradient */}
          <Typography
            variant="h1"
            className="fade-in-up"
            sx={{
              fontWeight: "900",
              fontFamily: "'Playfair Display', serif",
              mb: 4,
              fontSize: { xs: "2.8rem", md: "4.5rem" },
              lineHeight: 1.1,
              textAlign: {xs: "center", md: "start"},
              animationDelay: "0.2s",
              opacity: 0,
              animationFillMode: "forwards",
              letterSpacing: "0.02em",
            }}
          >
            <span className="premium-text">
              {words.map((word, wordIndex) => (
                <React.Fragment key={wordIndex}>
                  {word.split("").map((letter, letterIndex) => (
                    <span
                      key={`${wordIndex}-${letterIndex}`}
                      className="letter-hover"
                      onMouseEnter={() => handleLetterHover(wordIndex, letterIndex)}
                      onMouseLeave={handleMouseLeave}
                      style={{
                        display: 'inline-block',
                        transform: hoveredLetter === `${wordIndex}-${letterIndex}` 
                          ? 'translateY(-5px) scale(1.15)' 
                          : 'translateY(0) scale(1)',
                        textShadow: hoveredLetter === `${wordIndex}-${letterIndex}` 
                          ? '0 5px 20px rgba(200, 157, 52, 0.9), 0 10px 30px rgba(200, 157, 52, 0.6)'
                          : 'none'
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                  {wordIndex < words.length - 1 && " "}
                  {wordIndex === 2 && <br />}
                  {wordIndex === 5 && <br />}
                </React.Fragment>
              ))}
            </span>
          </Typography>

          {/* Subheadline with Enhanced Styling */}
          <Typography
            variant="h4"
            className="fade-in-up"
            sx={{
              mb: 5,
              fontSize: { xs: "1.2rem", md: "1.8rem" },
              fontFamily: "'Crimson Text', serif",
              textAlign: {xs: "center", md: "start"},
              fontWeight: 400,
              animationDelay: "0.4s",
              opacity: 0,
              animationFillMode: "forwards",
              color: "rgba(255, 255, 255, 0.9)",
              fontStyle: "italic",
              letterSpacing: "0.05em",
            }}
          >
            Connecting the world under one sun.
          </Typography>
          
          {/* Premium Buttons */}
          <Grid container spacing={4} className="fade-in-up" sx={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}>
            <Grid item>
              <Button
                variant="contained"
                sx={{
                  background: "linear-gradient(45deg, #C89D34 0%, #E8C878 100%)",
                  color: "#0D1B2A",
                  px: 5,
                  py: 2,
                  mx: {md: 0, xs: 2},
                  fontWeight: "700",
                  fontSize: "1.1rem",
                  border: "2px solid #C89D34",
                  position: "relative",
                  transition: "all 0.4s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  "&:hover": {
                    background: "linear-gradient(45deg, #E8C878 0%, #C89D34 100%)",
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow: "0 15px 30px rgba(200, 157, 52, 0.4)",
                  },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 3s infinite linear",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                  },
                  "&:hover::before": {
                    opacity: 1,
                  },
                }}
              >
                Submit Your Profile
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#9C4421",
                  color: "#9C4421",
                  px: 6,
                  py: 2,
                  mx: {md: 0, xs: 2},
                  fontWeight: "700",
                  fontSize: "1.1rem",
                  borderWidth: 2,
                  position: "relative",
                  transition: "all 0.4s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  background: "rgba(156, 68, 33, 0.1)",
                  backdropFilter: "blur(10px)",
                  "&:hover": {
                    backgroundColor: "#9C4421",
                    color: "white",
                    transform: "translateY(-3px)",
                    boxShadow: "0 15px 30px rgba(156, 68, 33, 0.3)",
                    borderColor: "#9C4421",
                  },
                }}
              >
                Contact Us
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Animated Sun Element */}
      <Box
        sx={{
          position: "absolute",
          bottom: "15%",
          right: "12%",
          width: "120px",
          height: "120px",
          background: "radial-gradient(circle, rgba(200,157,52,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "glowPulse 4s ease-in-out infinite",
          filter: "blur(1px)",
        }}
      />

      {/* Scroll Indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#C89D34",
          fontSize: "0.9rem",
          fontWeight: "300",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          animation: "fadeInUp 1s ease-out 1s forwards",
          opacity: 0,
          "&::after": {
            content: '""',
            position: "absolute",
            top: "25px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "1px",
            height: "30px",
            background: "linear-gradient(to bottom, #C89D34, transparent)",
            animation: "fadeInUp 1s ease-out 1.2s forwards",
            opacity: 0,
          },
        }}
      >
        Explore Our Legacy
      </Box>
    </Box>
  );
}