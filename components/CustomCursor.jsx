'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { styled } from '@mui/material/styles';

const CursorSystem = styled('div')({
  position: 'fixed',
  pointerEvents: 'none',
  zIndex: 9999,
});

const TradeCompass = styled(motion.div)({
  position: 'relative',
  filter: 'drop-shadow(0 0 6px rgba(200, 157, 52, 0.3))',
});

const CompassBase = styled('div')({
  width: '32px', // Reduced from 60px
  height: '32px', // Reduced from 60px
  background: 'radial-gradient(circle, #0D1B2A 40%, transparent 70%)',
  border: '2px solid #C89D34', // Thinner border
  borderRadius: '50%',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '100%',
    background: `
      repeating-conic-gradient(
        from 0deg,
        #C89D34 0deg 8deg, // Smaller segments
        transparent 8deg 16deg
      )
    `,
    borderRadius: '50%',
    animation: 'rotate 20s linear infinite',
  },
});

const AncientNeedle = styled(motion.div)({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '2px', // Thinner
  height: '12px', // Shorter
  background: 'linear-gradient(to top, #9C4421, #C89D34)',
  borderRadius: '1px',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-5px', // Smaller triangle
    left: '-2px',
    width: '6px',
    height: '6px',
    background: '#C89D34',
    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
  },
});

const TradeRoutes = styled(motion.div)({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '60px', // Reduced from 120px
  height: '60px',
});

const Route = styled(motion.div)({
  position: 'absolute',
  width: '1px', // Thinner
  height: '20px', // Shorter
  background: 'linear-gradient(to bottom, transparent, #C89D34, transparent)',
  transformOrigin: 'bottom center',
  top: '50%',
  left: '50%',
});

const CommodityParticles = styled(motion.div)({
  position: 'absolute',
  width: '3px', // Smaller particles
  height: '3px',
  background: '#C89D34',
  borderRadius: '50%',
  filter: 'drop-shadow(0 0 2px rgba(200, 157, 52, 0.6))',
});

const HieroglyphHover = styled(motion.div)({
  position: 'absolute',
  fontSize: '18px', // Smaller font
  fontFamily: '"Playfair Display", serif',
  color: '#C89D34',
  filter: 'drop-shadow(0 0 4px rgba(156, 68, 33, 0.4))',
});

const EnergyWave = styled(motion.div)({
  position: 'absolute',
  borderRadius: '50%',
  border: '1px solid rgba(200, 157, 52, 0.2)',
});

const AdvancedCompassCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState('default');
  const [isMobile, setIsMobile] = useState(false);
  const [particles, setParticles] = useState([]);
  const particleId = useRef(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) return;

    const mouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Less frequent particles
      if (Math.random() > 0.8) {
        setParticles(prev => [
          ...prev.slice(-8), // Fewer particles
          {
            id: particleId.current++,
            x: e.clientX + (Math.random() - 0.5) * 40, // Closer to cursor
            y: e.clientY + (Math.random() - 0.5) * 40,
            size: Math.random() * 2 + 1, // Smaller particles
            life: 1
          }
        ]);
      }
    };

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({ ...p, life: p.life - 0.08 })) // Faster disappearance
          .filter(p => p.life > 0)
      );
    }, 100);

    const handleVisibility = (e) => setIsVisible(e.type === 'mouseenter');

    const handleHover = (e) => {
      const target = e.target;
      
      if (target.closest('[data-commodity="oil"]')) {
        setCursorState('oil');
      } else if (target.closest('[data-commodity="lng"]')) {
        setCursorState('lng');
      } else if (target.closest('[data-commodity="fuel"]')) {
        setCursorState('fuel');
      } else if (target.closest('a[href*="contact"]')) {
        setCursorState('contact');
      } else if (target.closest('a')) {
        setCursorState('navigate');
      } else if (target.closest('button')) {
        setCursorState('action');
      } else if (target.closest('input, textarea')) {
        setCursorState('input');
      } else {
        setCursorState('hover');
      }
    };

    const handleHoverLeave = () => setCursorState('default');

    window.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseenter', handleVisibility);
    document.addEventListener('mouseleave', handleVisibility);

    const elements = document.querySelectorAll(
      'a, button, input, textarea, select, [role="button"], [data-commodity]'
    );

    elements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleHoverLeave);
    });

    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseenter', handleVisibility);
      document.removeEventListener('mouseleave', handleVisibility);
      window.removeEventListener('resize', checkMobile);
      clearInterval(particleInterval);
      
      elements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleHoverLeave);
      });
      
      document.body.style.cursor = '';
    };
  }, [isMobile]);

  // Fixed positioning offsets for smaller size
  const getPositionOffset = () => {
    const baseOffset = 16; // Half of 32px width/height
    
    switch(cursorState) {
      case 'hover': return baseOffset;
      case 'navigate': return baseOffset + 2;
      case 'action': return baseOffset + 4;
      case 'contact': return baseOffset + 6;
      case 'input': return baseOffset;
      case 'oil': return baseOffset + 3;
      case 'lng': return baseOffset + 3;
      case 'fuel': return baseOffset + 3;
      default: return baseOffset;
    }
  };

  const compassVariants = {
    default: {
      x: position.x - getPositionOffset(),
      y: position.y - getPositionOffset(),
      scale: 1,
      rotate: 0,
    },
    hover: {
      x: position.x - (getPositionOffset() + 2),
      y: position.y - (getPositionOffset() + 2),
      scale: 1.1,
      rotate: 180,
    },
    navigate: {
      x: position.x - (getPositionOffset() + 3),
      y: position.y - (getPositionOffset() + 3),
      scale: 1.15,
      rotate: 270,
    },
    action: {
      x: position.x - (getPositionOffset() + 4),
      y: position.y - (getPositionOffset() + 4),
      scale: 1.2,
      rotate: 360,
    },
    contact: {
      x: position.x - (getPositionOffset() + 5),
      y: position.y - (getPositionOffset() + 5),
      scale: 1.25,
      rotate: 450,
    },
    input: {
      x: position.x - getPositionOffset(),
      y: position.y - getPositionOffset(),
      scale: 1.05,
      rotate: 90,
    },
    oil: {
      x: position.x - (getPositionOffset() + 3),
      y: position.y - (getPositionOffset() + 3),
      scale: 1.15,
      rotate: 45,
    },
    lng: {
      x: position.x - (getPositionOffset() + 3),
      y: position.y - (getPositionOffset() + 3),
      scale: 1.15,
      rotate: 135,
    },
    fuel: {
      x: position.x - (getPositionOffset() + 3),
      y: position.y - (getPositionOffset() + 3),
      scale: 1.15,
      rotate: 225,
    },
  };

  const needleVariants = {
    default: { rotate: 0 },
    hover: { rotate: 180 },
    navigate: { rotate: 270 },
    action: { rotate: 360 },
    contact: { rotate: 450 },
    input: { rotate: 90 },
    oil: { rotate: 45 },
    lng: { rotate: 135 },
    fuel: { rotate: 225 },
  };

  const routeVariants = {
    animate: {
      rotate: 360,
      transition: {
        rotate: {
          duration: 15, // Faster rotation
          repeat: Infinity,
          ease: "linear"
        }
      }
    }
  };

  const particleVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 }
  };

  const glyphVariants = {
    default: { scale: 0, opacity: 0 },
    hover: { scale: 1, opacity: 1, x: 25, y: -8 }, // Closer to cursor
    navigate: { scale: 1, opacity: 1, x: 25, y: -8 },
    action: { scale: 1, opacity: 1, x: 25, y: -8 },
    contact: { scale: 1, opacity: 1, x: 25, y: -8 },
    input: { scale: 1, opacity: 1, x: 25, y: -8 },
    oil: { scale: 1, opacity: 1, x: 25, y: -8 },
    lng: { scale: 1, opacity: 1, x: 25, y: -8 },
    fuel: { scale: 1, opacity: 1, x: 25, y: -8 },
  };

  const waveVariants = {
    default: { scale: 1, opacity: 0 },
    hover: { scale: 1.3, opacity: 0.2 }, // Smaller wave
    navigate: { scale: 1.4, opacity: 0.3 },
    action: { scale: 1.5, opacity: 0.4 },
  };

  if (isMobile || !isVisible) return null;

  const getHieroglyph = () => {
    switch(cursorState) {
      case 'oil': return '⛽';
      case 'lng': return '🔥';
      case 'fuel': return '⚡';
      case 'navigate': return '🧭';
      case 'action': return '⚡';
      case 'contact': return '✉️';
      case 'input': return '📝';
      case 'hover': return '☀️';
      default: return '𓂀';
    }
  };

  const getCommodityColor = () => {
    switch(cursorState) {
      case 'oil': return '#333333';
      case 'lng': return '#00a8ff';
      case 'fuel': return '#ff6b6b';
      default: return '#C89D34';
    }
  };

  return (
    <CursorSystem>
      {/* Animated Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <CommodityParticles
            key={particle.id}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={particleVariants}
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              background: getCommodityColor(),
              opacity: particle.life,
            }}
            transition={{ duration: 0.3 }} // Faster transition
          />
        ))}
      </AnimatePresence>

      {/* Energy Wave */}
      <EnergyWave
        variants={waveVariants}
        animate={cursorState}
        transition={{ duration: 0.3 }}
        style={{
          left: position.x - 20, // Smaller offset
          top: position.y - 20,
          width: 40, // Smaller wave
          height: 40,
          borderColor: getCommodityColor(),
        }}
      />

      {/* Main Compass */}
      <TradeCompass
        variants={compassVariants}
        animate={cursorState}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <CompassBase>
          {/* Animated Trade Routes */}
          <TradeRoutes variants={routeVariants} animate="animate">
            {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
              <Route
                key={angle}
                style={{ transform: `rotate(${angle}deg) translateY(-10px)` }} // Shorter distance
              />
            ))}
          </TradeRoutes>
          
          <AncientNeedle
            variants={needleVariants}
            animate={cursorState}
            transition={{ type: "spring", damping: 25, stiffness: 150 }}
            style={{ background: `linear-gradient(to top, ${getCommodityColor()}, #C89D34)` }}
          />
        </CompassBase>

        {/* Contextual Hieroglyph */}
        <HieroglyphHover
          variants={glyphVariants}
          animate={cursorState}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          style={{ color: getCommodityColor() }}
        >
          {getHieroglyph()}
        </HieroglyphHover>
      </TradeCompass>
    </CursorSystem>
  );
};

export default AdvancedCompassCursor;