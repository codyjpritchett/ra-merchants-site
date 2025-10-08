"use client";
import React, { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";
import Image from 'next/image';

export default function LoadingScreen({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const boatRef = useRef(null);

  useEffect(() => {
    let progressInterval;

    if (phase === 0) {
      progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 1;
        });
      }, 40);
    }

    const timeline = setTimeout(() => {
      setPhase(1);
      setTimeout(() => {
        setIsLoading(false);
      }, 800);
    }, 4800);

    return () => {
      clearTimeout(timeline);
      clearInterval(progressInterval);
    };
  }, [phase]);

  if (!isLoading) {
    return children;
  }

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0A1525 0%, #0D1B2A 100%)",
        color: "white",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
        opacity: phase === 1 ? 0 : 1,
        transition: "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `
            radial-gradient(circle at 20% 30%, rgba(200, 157, 52, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(156, 68, 33, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)
          `,
          animation: "backgroundPulse 8s ease-in-out infinite",
        },
      }}
    >

      {/* Animated Ocean Waves */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "30%",
          background: "linear-gradient(to top, rgba(10, 21, 37, 0.9) 0%, transparent 100%)",
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "200%",
            height: "60px",
            background: "url('data:image/svg+xml,%3Csvg viewBox=%270 0 100 20%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cpath d=%27M0 10 Q25 5 50 10 T100 10 L100 20 L0 20 Z%27 fill=%27%23C89D34%27 opacity=%270.15%27/%3E%3C/svg%3E') repeat-x",
            animation: "waveMove 12s linear infinite",
          },
          "&::after": {
            bottom: "20px",
            height: "40px",
            opacity: 0.6,
            animationDelay: "-6s",
            animationDuration: "10s",
          },
        }}
      />

      {/* Premium Boat Container with Enhanced Animation */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: phase === 1 ? "translateY(-50px) scale(0.9)" : "translateY(0) scale(1)",
          transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Optimized Boat Image with Next.js Image component */}
        <Box
          ref={boatRef}
          sx={{
            position: 'relative',
            width: 360,
            height: 240,
            filter: `
              drop-shadow(0 0 25px rgba(200, 157, 52, 0.6))
              drop-shadow(0 0 40px rgba(200, 157, 52, 0.3))
            `,
            animation: `
              premiumFloat 6s ease-in-out infinite,
              gentleSway 8s ease-in-out infinite,
              softGlow 4s ease-in-out infinite
            `,
            transformOrigin: "center 70%",
            transition: "all 0.3s ease-out",
            "&:hover": {
              filter: `
                drop-shadow(0 0 30px rgba(200, 157, 52, 0.8))
                drop-shadow(0 0 60px rgba(200, 157, 52, 0.4))
              `,
            },
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
        >
          <Image
            src="/images/Boat.png"
            alt="Premium Boat Logo"
            fill
            sizes="350px"
            style={{
              objectFit: 'contain',
              objectPosition: 'center',
            }}
            priority // High priority for loading screen image
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)} // Fallback if image fails to load
          />
        </Box>

        {/* Boat Reflection */}
        <Box
          sx={{
            width: 200,
            height: 20,
            background: "linear-gradient(to top, rgba(200, 157, 52, 0.2), transparent)",
            borderRadius: "50%",
            marginTop: 2,
            opacity: imageLoaded ? 0.6 : 0,
            animation: "reflectionPulse 6s ease-in-out infinite",
            filter: "blur(2px)",
            transition: 'opacity 0.5s ease-in-out',
          }}
        />

        {/* Particle Effects Around Boat */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 300,
            height: 300,
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
            "&::before, &::after, & .particle": {
              content: '""',
              position: "absolute",
              background: "rgba(200, 157, 52, 0.6)",
              borderRadius: "50%",
              animation: "particleFloat 4s ease-in-out infinite",
            },
            "&::before": {
              width: 4,
              height: 4,
              top: "20%",
              left: "30%",
              animationDelay: "0s",
            },
            "&::after": {
              width: 3,
              height: 3,
              top: "60%",
              right: "25%",
              animationDelay: "1.5s",
            },
            "& .particle:nth-of-type(1)": {
              width: 2,
              height: 2,
              bottom: "40%",
              left: "20%",
              animationDelay: "0.8s",
            },
            "& .particle:nth-of-type(2)": {
              width: 3,
              height: 3,
              top: "30%",
              right: "15%",
              animationDelay: "2.2s",
            },
          }}
        >
          <Box className="particle" />
          <Box className="particle" />
        </Box>
      </Box>

      {/* Enhanced Progress Bar */}
      <Box
        sx={{
          width: 320,
          height: 3,
          backgroundColor: "rgba(250, 249, 246, 0.1)",
          marginTop: 8,
          position: "relative",
          overflow: "hidden",
          borderRadius: "2px",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(200, 157, 52, 0.1)",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #C89D34, #D4AF37, #E8C260, #F4D03F)",
            transition: "width 0.04s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: `
              0 0 20px rgba(200, 157, 52, 0.6),
              0 0 40px rgba(200, 157, 52, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.2)
            `,
            borderRadius: "2px",
            animation: "progressGlow 2s ease-in-out infinite",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            animation: "shimmer 2s ease-in-out infinite",
            opacity: progress > 0 && progress < 100 ? 1 : 0,
            transition: "opacity 0.3s ease",
          },
        }}
      />

      {/* Enhanced Keyframes */}
      <style>
        {`
          @keyframes premiumFloat {
            0%, 100% { 
              transform: translateY(0px) rotateX(0deg); 
            }
            50% { 
              transform: translateY(-15px) rotateX(2deg); 
            }
          }

          @keyframes gentleSway {
            0%, 100% { 
              transform: rotate(-1deg) translateX(0px); 
            }
            25% { 
              transform: rotate(1.5deg) translateX(2px); 
            }
            75% { 
              transform: rotate(-0.5deg) translateX(-2px); 
            }
          }

          @keyframes softGlow {
            0%, 100% { 
              filter: drop-shadow(0 0 25px rgba(200, 157, 52, 0.6))
                      drop-shadow(0 0 40px rgba(200, 157, 52, 0.3));
            }
            50% { 
              filter: drop-shadow(0 0 30px rgba(200, 157, 52, 0.8))
                      drop-shadow(0 0 50px rgba(200, 157, 52, 0.4));
            }
          }

          @keyframes waveMove {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          @keyframes backgroundPulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }

          @keyframes reflectionPulse {
            0%, 100% { opacity: 0.4; transform: scaleX(0.95); }
            50% { opacity: 0.7; transform: scaleX(1); }
          }

          @keyframes particleFloat {
            0%, 100% { 
              transform: translateY(0) translateX(0) scale(1);
              opacity: 0;
            }
            50% { 
              transform: translateY(-20px) translateX(10px) scale(1.2);
              opacity: 1;
            }
          }

          @keyframes progressGlow {
            0%, 100% { 
              box-shadow: 
                0 0 20px rgba(200, 157, 52, 0.6),
                0 0 40px rgba(200, 157, 52, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.2);
            }
            50% { 
              box-shadow: 
                0 0 25px rgba(200, 157, 52, 0.8),
                0 0 50px rgba(200, 157, 52, 0.4),
                inset 0 1px 0 rgba(255, 255, 255, 0.3);
            }
          }

          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
      </style>
    </Box>
  );
}