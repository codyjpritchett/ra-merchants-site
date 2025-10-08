"use client";
import React, { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";

export default function LoadingScreen({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const canvasRef = useRef(null);
  const hasMounted = useRef(false);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }
  }, []);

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
      }, 50);
    }

    const timeline = setTimeout(() => {
      setPhase(1); // Start fade out
      
      setTimeout(() => {
        setIsLoading(false);
        // Stop animation after fade out is complete
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      }, 600);
    }, 5000);

    return () => {
      clearTimeout(timeline);
      clearInterval(progressInterval);
    };
  }, [phase]);

  // Premium Ship Animation - Now continues during fade out
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let time = 0;

    const draw = () => {
      if (!ctx) return;

      time += 0.02;
      
      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#0A1525');
      gradient.addColorStop(1, '#0D1B2A');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 50; // Position ship slightly above center

      // Always draw the animation, but apply opacity based on phase
      const opacity = phase === 1 ? 1 - (time * 2) : 1; // Fade out during phase 1
      drawShipAndWaves(ctx, centerX, centerY, time, opacity);

      // Continue animation until component unmounts or phase completes
      if (phase === 1 && opacity <= 0) {
        // Animation will naturally stop when opacity reaches 0
        return;
      }
      
      animationRef.current = requestAnimationFrame(draw);
    };

    const drawShipAndWaves = (ctx, cx, cy, time, opacity = 1) => {
      // Draw ocean waves
      drawWaves(ctx, cx, cy, time, opacity);
      
      // Draw sailing ship
      drawShip(ctx, cx, cy, time, opacity);
      
      // Draw stars/navigation elements
      drawNavigationElements(ctx, cx, cy, time, opacity);
    };

    const drawWaves = (ctx, cx, cy, time, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity * 0.6;
      
      const waveCount = 3;
      for (let i = 0; i < waveCount; i++) {
        const waveHeight = 15 + i * 5;
        const waveWidth = 400 + i * 100;
        const waveY = cy + 80 + i * 20;
        const waveSpeed = time * (0.3 + i * 0.1);
        
        ctx.beginPath();
        ctx.moveTo(cx - waveWidth / 2, waveY);
        
        for (let x = cx - waveWidth / 2; x <= cx + waveWidth / 2; x += 10) {
          const waveX = (x - (cx - waveWidth / 2)) / waveWidth;
          const sineValue = Math.sin(waveX * Math.PI * 4 + waveSpeed) * waveHeight;
          ctx.lineTo(x, waveY + sineValue);
        }
        
        ctx.lineTo(cx + waveWidth / 2, waveY);
        ctx.closePath();
        
        const waveGradient = ctx.createLinearGradient(cx - waveWidth / 2, waveY - waveHeight, cx + waveWidth / 2, waveY + waveHeight);
        waveGradient.addColorStop(0, 'rgba(200, 157, 52, 0.3)');
        waveGradient.addColorStop(0.5, 'rgba(156, 68, 33, 0.2)');
        waveGradient.addColorStop(1, 'rgba(13, 27, 42, 0.1)');
        
        ctx.fillStyle = waveGradient;
        ctx.fill();
        
        // Wave highlights
        ctx.strokeStyle = `rgba(200, 157, 52, ${0.2 * opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      
      ctx.restore();
    };

    const drawShip = (ctx, cx, cy, time, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      
      const shipY = cy + 30 + Math.sin(time * 0.5) * 5; // Gentle bobbing motion
      const shipX = cx + Math.sin(time * 0.3) * 10; // Gentle side-to-side motion
      
      // Ship hull
      ctx.fillStyle = `rgba(250, 249, 246, ${0.9 * opacity})`;
      ctx.beginPath();
      ctx.moveTo(shipX - 60, shipY + 15);
      ctx.lineTo(shipX + 60, shipY + 15);
      ctx.lineTo(shipX + 40, shipY + 25);
      ctx.lineTo(shipX - 40, shipY + 25);
      ctx.closePath();
      ctx.fill();
      
      // Ship deck
      ctx.fillStyle = `rgba(200, 157, 52, ${0.8 * opacity})`;
      ctx.fillRect(shipX - 50, shipY - 5, 100, 20);
      
      // Main mast
      ctx.fillStyle = `rgba(250, 249, 246, ${0.9 * opacity})`;
      ctx.fillRect(shipX - 2, shipY - 80, 4, 75);
      
      // Sails
      ctx.fillStyle = `rgba(250, 249, 246, ${0.7 * opacity})`;
      ctx.beginPath();
      ctx.moveTo(shipX, shipY - 80);
      ctx.lineTo(shipX + 40, shipY - 40);
      ctx.lineTo(shipX, shipY - 40);
      ctx.closePath();
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(shipX, shipY - 80);
      ctx.lineTo(shipX - 40, shipY - 40);
      ctx.lineTo(shipX, shipY - 40);
      ctx.closePath();
      ctx.fill();
      
      // Sail details (lines)
      ctx.strokeStyle = `rgba(200, 157, 52, ${0.5 * opacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(shipX, shipY - 80);
      ctx.lineTo(shipX + 40, shipY - 40);
      ctx.moveTo(shipX, shipY - 80);
      ctx.lineTo(shipX - 40, shipY - 40);
      ctx.stroke();
      
      // Golden glow around ship
      const glowGradient = ctx.createRadialGradient(shipX, shipY, 30, shipX, shipY, 100);
      glowGradient.addColorStop(0, `rgba(200, 157, 52, ${0.3 * opacity})`);
      glowGradient.addColorStop(1, 'rgba(200, 157, 52, 0)');
      
      ctx.fillStyle = glowGradient;
      ctx.fillRect(shipX - 100, shipY - 100, 200, 200);
      
      ctx.restore();
    };

    const drawNavigationElements = (ctx, cx, cy, time, opacity) => {
      ctx.save();
      ctx.globalAlpha = opacity * 0.8;
      
      // Draw stars/compass points
      const starCount = 20;
      for (let i = 0; i < starCount; i++) {
        const angle = (i / starCount) * Math.PI * 2;
        const distance = 150 + Math.sin(time * 0.2 + i) * 20;
        const x = cx + Math.cos(angle) * distance;
        const y = cy + Math.sin(angle) * distance;
        const size = 1 + Math.sin(time * 0.5 + i) * 0.5;
        
        ctx.fillStyle = `rgba(200, 157, 52, ${0.7 + Math.sin(time + i) * 0.3})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Draw compass rose in the background
      ctx.globalAlpha = opacity * 0.2;
      ctx.strokeStyle = `rgba(200, 157, 52, 0.5)`;
      ctx.lineWidth = 1;
      
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.restore();
    };

    // Start the animation
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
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
        transition: 'opacity 0.6s ease-in-out',
      }}
    >
      {/* Canvas for ship animation - animation continues during fade */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
        width={dimensions.width}
        height={dimensions.height}
      />

      {/* Loading Bar positioned below the ship */}
      <Box
        sx={{
          width: 300,
          height: 3,
          backgroundColor: 'rgba(250, 249, 246, 0.15)',
          marginTop: '280px',
          position: 'relative',
          overflow: 'hidden',
          opacity: phase === 1 ? 0 : 1,
          transition: 'opacity 0.4s ease-in-out',
          borderRadius: '2px',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #C89D34, #D4AF37, #E8C260)',
            transition: 'width 0.05s linear',
            boxShadow: '0 0 15px rgba(200, 157, 52, 0.6)',
            borderRadius: '2px',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '25px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4))',
            opacity: progress > 0 && progress < 100 ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
            borderRadius: '2px',
          },
        }}
      />

      {/* Ocean-inspired Glow Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '300px',
          background: 'radial-gradient(ellipse at center, rgba(200, 157, 52, 0.15) 0%, transparent 70%)',
          opacity: phase === 1 ? 0 : 0.4,
          transition: 'opacity 0.5s ease-in-out',
          animation: "oceanGlow 4s ease-in-out infinite",
          zIndex: -1,
          "@keyframes oceanGlow": {
            "0%, 100%": { opacity: 0.3 },
            "50%": { opacity: 0.6 },
          },
        }}
      />
    </Box>
  );
}