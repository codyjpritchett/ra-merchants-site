"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Container,
  useTheme,
  useMediaQuery,
  Paper,
  Snackbar,
  Alert
} from "@mui/material";
import { styled, keyframes } from "@mui/system";
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import Image from 'next/image';
import { sendFormData } from "../utils/sendForm"

// Animation keyframes
const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

const pulseGold = keyframes`
  0% { border-color: rgba(200, 157, 52, 0.3); }
  50% { border-color: rgba(200, 157, 52, 0.8); }
  100% { border-color: rgba(200, 157, 52, 0.3); }
`;

// Fixed styled components with shouldForwardProp
const AnimatedSection = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isVisible'
})(({ isVisible }) => ({
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
  transition: 'all 0.8s ease-out',
}));

const AnimatedCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'isVisible' && prop !== 'delay'
})(({ isVisible, delay = 0 }) => ({
  background: 'linear-gradient(145deg, rgba(13, 27, 42, 0.95) 0%, rgba(13, 27, 42, 0.85) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(200, 157, 52, 0.3)',
  borderRadius: '12px',
  position: 'relative',
  overflow: 'hidden',
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
  transition: `all 0.6s ease-out ${delay}ms`,
  '&:hover': {
    transform: isVisible ? 'translateY(-5px)' : 'translateX(-30px)',
    border: '1px solid rgba(200, 157, 52, 0.6)',
    animation: `${pulseGold} 2s ease-in-out infinite`,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #C89D34, transparent)',
    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
    transition: 'transform 0.8s ease-out',
  },
}));

const AnimatedFormCard = styled(AnimatedCard, {
  shouldForwardProp: (prop) => prop !== 'isVisible' && prop !== 'delay'
})(({ isVisible, delay = 0 }) => ({
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
  transition: `all 0.6s ease-out ${delay}ms`,
}));

// Updated GoldAvatar to use Image component
const GoldAvatarContainer = styled(Box)({
  width: 80,
  height: 80,
  border: `3px solid #C89D34`,
  borderRadius: '50%',
  animation: `${floatAnimation} 4s ease-in-out infinite`,
  background: 'linear-gradient(45deg, #0D1B2A, #1B2B3A)',
  transition: 'transform 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'scale(1.05)',
  },
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    color: 'white',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: 'rgba(200, 157, 52, 0.3)',
      transition: 'border-color 0.3s ease',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(200, 157, 52, 0.6)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#C89D34',
      boxShadow: '0 0 0 2px rgba(200, 157, 52, 0.1)',
      animation: `${pulseGold} 2s ease-in-out`,
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(200, 157, 52, 0.8)',
    transition: 'all 0.3s ease',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#C89D34',
    transform: 'translate(14px, -9px) scale(0.75)',
  },
});

const SubmitButton = styled(Button)({
  background: 'linear-gradient(45deg, #C89D34 30%, #9C4421 90%)',
  color: '#0D1B2A',
  fontWeight: 'bold',
  padding: '12px 32px',
  borderRadius: '8px',
  fontSize: '16px',
  textTransform: 'none',
  transition: 'all 0.4s ease',
  position: 'relative',
  overflow: 'hidden',
  transform: 'translateY(0)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(200, 157, 52, 0.4)',
    background: 'linear-gradient(45deg, #9C4421 30%, #C89D34 90%)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
    transition: 'left 0.6s ease',
  },
  '&:hover::before': {
    left: '100%',
  },
});

// Fixed AnimatedTypography with shouldForwardProp
const AnimatedTypography = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'isVisible' && prop !== 'delay'
})(({ isVisible, delay = 0 }) => ({
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
  transition: `all 0.6s ease-out ${delay}ms`,
}));

export default function ContactSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isVisible, setIsVisible] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({
    background: false,
    founder1: false,
    founder2: false
  });
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: ''
  });

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' // 'success' | 'error'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await sendFormData(formData);
      
      if (result.success) {
        showSnackbar('Profile submitted successfully! We will contact you soon.', 'success');
        // Reset form
        setFormData({
          name: '',
          contact: '',
          message: ''
        });
      } else {
        showSnackbar(`❌ ${result.message}`, 'error');
      }
    } catch (error) {
      showSnackbar('Failed to submit form. Please try again later.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageLoad = (imageName) => {
    setImagesLoaded(prev => ({
      ...prev,
      [imageName]: true
    }));
  };

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: 10,
        px: 2,
        background: `linear-gradient(rgba(13, 27, 42, 0.85), rgba(13, 27, 42, 0.90))`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Optimized Background Image */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: imagesLoaded.background ? 0.3 : 0,
          transition: 'opacity 0.5s ease-in-out',
          zIndex: -1,
        }}
      >
        <Image
          src="/images/aboutBg.png"
          alt="Background texture"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
          }}
          priority
          quality={75}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
          onLoad={() => handleImageLoad('background')}
          onError={() => handleImageLoad('background')}
        />
      </Box>

      {/* Fallback background gradient */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #0D1B2A 0%, #1B2B3A 50%, #0D1B2A 100%)',
          zIndex: -2,
          opacity: 0.7,
        }}
      />

      <Container maxWidth="xl" id="contact-section">
        <AnimatedTypography
          variant="h2"
          fontWeight="bold"
          align="center"
          isVisible={isVisible}
          sx={{
            color: "#C89D34",
            mb: 6,
            fontFamily: '"Playfair Display", serif',
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            textShadow: '0 4px 8px rgba(0,0,0,0.3)',
          }}
        >
          Connect With Us
        </AnimatedTypography>

        <Grid container spacing={4} alignItems={'center'} justifyContent={'space-around'}>
          {/* Founders Section */}
          <Grid item size={{xs:12, md: 7.7}}>
            <AnimatedSection isVisible={isVisible}>
              <AnimatedTypography
                variant="h4"
                isVisible={isVisible}
                delay={200}
                sx={{
                  color: "#C89D34",
                  mb: 4,
                  fontFamily: '"Playfair Display", serif',
                  textAlign: 'center',
                }}
              >
                Our Leadership
              </AnimatedTypography>
              
              <Grid container spacing={3}>
                {/* Founder 1 - Hardcoded */}
                <Grid item size={{xs:12, md: 6}}>
                  <AnimatedCard 
                    isVisible={isVisible} 
                    delay={300}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                        <GoldAvatarContainer>
                          <Image
                            src="/company/Founder1.jpg"
                            alt="Cody Pritchett - Chief Executive Officer"
                            fill
                            sizes="(max-width: 768px) 80px, 80px"
                            style={{
                              objectFit: 'cover',
                              objectPosition: 'center',
                            }}
                            quality={85}
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
                            onLoad={() => handleImageLoad('founder1')}
                            onError={() => handleImageLoad('founder1')}
                          />
                        </GoldAvatarContainer>
                        <Typography variant="h6" sx={{ mt: 2, color: "white", fontWeight: 'bold' }}>
                          Cody Pritchett
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#C89D34', mb: 2 }}>
                          Chief Executive Officer
                        </Typography>
                        
                        <Box sx={{ width: '100%', mt: 1 }}>
                          <Box display="flex" alignItems="center" mb={1}>
                            <EmailIcon sx={{ fontSize: 16, color: '#C89D34', mr: 1 }} />
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              cody@ramerchants.com
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center">
                            <PhoneIcon sx={{ fontSize: 16, color: '#C89D34', mr: 1 }} />
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              +18013614407 
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </AnimatedCard>
                </Grid>

                {/* Founder 2 - Hardcoded */}
                <Grid item size={{xs:12, md: 6}}>
                  <AnimatedCard 
                    isVisible={isVisible} 
                    delay={400}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                        <GoldAvatarContainer>
                          <Image
                            src="/company/Founder2.jpg"
                            alt="Spencer Sorensen - Chief Operations Officer"
                            fill
                            sizes="(max-width: 768px) 80px, 80px"
                            style={{
                              objectFit: 'cover',
                              objectPosition: 'center',
                            }}
                            quality={85}
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
                            onLoad={() => handleImageLoad('founder2')}
                            onError={() => handleImageLoad('founder2')}
                          />
                        </GoldAvatarContainer>
                        <Typography variant="h6" sx={{ mt: 2, color: "white", fontWeight: 'bold' }}>
                          Spencer Sorensen
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#C89D34', mb: 2 }}>
                          Chief Operations Officer
                        </Typography>
                        
                        <Box sx={{ width: '100%', mt: 1 }}>
                          <Box display="flex" alignItems="center" mb={1}>
                            <EmailIcon sx={{ fontSize: 16, color: '#C89D34', mr: 1 }} />
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              spencer@ramerchants.com
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center">
                            <PhoneIcon sx={{ fontSize: 16, color: '#C89D34', mr: 1 }} />
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              +18015770405 
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </AnimatedCard>
                </Grid>
              </Grid>

              {/* Company Info */}
              <Box
                sx={{
                  mt: 3,
                  transition: 'all 0.6s ease-out',
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isVisible ? 1 : 0,
                  transitionDelay: '500ms'
                }}
              >
                <Paper
                  sx={{
                    p: 3,
                    background: 'rgba(200, 157, 52, 0.1)',
                    border: '1px solid rgba(200, 157, 52, 0.3)',
                    borderRadius: '8px',
                  }}
                >
                  <Box display="flex" alignItems="center">
                    <BusinessIcon sx={{ color: '#C89D34', mr: 2 }} />
                    <Box>
                      <Typography variant="h6" sx={{ color: '#C89D34' }}>
                        Ra Merchants Global
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                        Commodities Brokerage • Trust Since Inception
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </AnimatedSection>
          </Grid>

          {/* Contact Form Section */}
          <Grid item xs={12} md={7} id="profile-section">
            <AnimatedFormCard isVisible={isVisible} delay={200}>
              <CardContent sx={{ p: 4 }}>
                <AnimatedTypography
                  variant="h4"
                  isVisible={isVisible}
                  delay={300}
                  sx={{
                    color: "#C89D34",
                    mb: 1,
                    fontFamily: '"Playfair Display", serif',
                  }}
                >
                  Begin Your Journey With Us
                </AnimatedTypography>
                
                <AnimatedTypography 
                  variant="body1" 
                  isVisible={isVisible}
                  delay={400}
                  sx={{ color: 'rgba(255,255,255,0.8)', mb: 4 }}
                >
                  Share your profile and let's explore how we can create value together through trusted partnership.
                </AnimatedTypography>

                <Box 
                  sx={{ 
                    bgcolor: 'rgba(200, 157, 52, 0.3)', 
                    mb: 4,
                    height: '1px',
                    transition: 'all 0.6s ease-out',
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left',
                  }} 
                />

                <Box 
                  component="form" 
                  onSubmit={handleSubmit} 
                  sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 3,
                  }}
                >
                  <Box sx={{
                    transition: 'all 0.5s ease-out',
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: '500ms'
                  }}>
                    <StyledTextField
                      name="name"
                      label="Full Name"
                      variant="outlined"
                      fullWidth
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Box>

                  <Box sx={{
                    transition: 'all 0.5s ease-out',
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: '600ms'
                  }}>
                    <StyledTextField
                      name="contact"
                      label="Email or WhatsApp Number"
                      variant="outlined"
                      fullWidth
                      required
                      value={formData.contact}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Box>

                  <Box sx={{
                    transition: 'all 0.5s ease-out',
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: '700ms'
                  }}>
                    <StyledTextField
                      name="message"
                      label="Who do you represent & how can we help?"
                      variant="outlined"
                      fullWidth
                      multiline
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Box>

                  <Box sx={{ 
                    textAlign: 'center', 
                    mt: 2, 
                    transition: 'all 0.5s ease-out',
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: '800ms'
                  }}>
                    <SubmitButton 
                      type="submit" 
                      size="large"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Your Profile'}
                    </SubmitButton>
                  </Box>

                  <Box sx={{
                    transition: 'all 0.6s ease-out',
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: '900ms'
                  }}>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: 'rgba(255,255,255,0.6)', 
                        textAlign: 'center', 
                        mt: 2,
                      }}
                    >
                      We respect your privacy and will respond within 24 hours.
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </AnimatedFormCard>
          </Grid>
        </Grid>
      </Container>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: '100%',
            backgroundColor: snackbar.severity === 'success' ? '#4CAF50' : '#F44336',
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}