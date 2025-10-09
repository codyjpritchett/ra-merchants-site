"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Card,
  CardContent,
} from "@mui/material";
import { CheckCircle, AccountBalance, Public } from "@mui/icons-material";

export default function AboutSection() {
  const elementsRef = useRef([]);
  const [elementVisibles, setElementVisibles] = useState({});
  const [hasAnimated, setHasAnimated] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({
    team1: false,
    team2: false,
  });

  useEffect(() => {
    const observers = [];
    const currentElements = elementsRef.current;

    // Create a single observer for the entire section
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Animate all elements sequentially
          currentElements.forEach((element, index) => {
            if (!element) return;

            setTimeout(() => {
              setElementVisibles((prev) => ({
                ...prev,
                [index]: true,
              }));
            }, index * 150); // Stagger the animations
          });
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px",
      }
    );

    // Observe the main container
    const container = document.getElementById("about-section-container");
    if (container) {
      sectionObserver.observe(container);
    }

    return () => {
      if (container) {
        sectionObserver.unobserve(container);
      }
    };
  }, [hasAnimated]);

  const addToRefs = (el, index) => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current[index] = el;
    }
  };

  const handleImageLoad = (imageName) => {
    setImagesLoaded((prev) => ({
      ...prev,
      [imageName]: true,
    }));
  };

  return (
    <Box
      id="about-section-container"
      position="relative"
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      sx={{
        background: "linear-gradient(135deg, #0D1B2A 0%, #1A2F4B 100%)",
        overflow: "hidden",
      }}
    >
      {/* Animated Gold Accent Lines */}
      <Box
        position="absolute"
        top={0}
        left={0}
        width="100%"
        height="4px"
        sx={{
          background:
            "linear-gradient(90deg, transparent, #C89D34, transparent)",
          animation: "shine 3s ease-in-out infinite",
        }}
      />

      <Container
        sx={{ position: "relative", zIndex: 2, color: "white", py: 8 }}
      >
        {/* Main Header */}
        <Box
          ref={(el) => addToRefs(el, 0)}
          textAlign="center"
          mb={6}
          sx={{
            transform: elementVisibles[0]
              ? "translateY(0)"
              : "translateY(30px)",
            opacity: elementVisibles[0] ? 1 : 0,
            transition: "all 0.8s ease-out",
          }}
        >
          <Typography
            variant="h1"
            fontWeight="bold"
            gutterBottom
            sx={{
              color: "#C89D34",
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            About Ra Merchants
          </Typography>
          <Divider
            sx={{
              bgcolor: "#C89D34",
              width: "120px",
              height: "3px",
              margin: "0 auto",
              mb: 3,
            }}
          />
          <Typography
            variant="h5"
            sx={{
              fontStyle: "italic",
              maxWidth: "800px",
              margin: "0 auto",
              color: "#FAF9F6",
              fontSize: { xs: "1.2rem", md: "1.5rem" },
            }}
          >
            "We trade in trust before we trade in goods."
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Brand Story Section */}
          <Grid item xs={12} lg={6}>
            <Box
              ref={(el) => addToRefs(el, 1)}
              sx={{
                transform: elementVisibles[1]
                  ? "translateX(0) scale(1)"
                  : "translateX(-50px) scale(0.95)",
                opacity: elementVisibles[1] ? 1 : 0,
                transition: "all 0.6s ease-out",
              }}
            >
              <Card
                sx={{
                  background: "rgba(13, 27, 42, 0.8)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(200, 157, 52, 0.3)",
                  borderRadius: 2,
                  height: "100%",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: elementVisibles[1] ? "translateY(-5px)" : "none",
                    borderColor: "#C89D34",
                    boxShadow: "0 10px 30px rgba(200, 157, 52, 0.2)",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <AccountBalance
                      sx={{
                        color: "#C89D34",
                        fontSize: 32,
                        mr: 2,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.1)",
                          color: "#FAF9F6",
                        },
                      }}
                    />
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{
                        color: "#C89D34",
                        fontSize: { xs: "1.8rem", md: "2.2rem" },
                      }}
                    >
                      Our Heritage
                    </Typography>
                  </Box>
                  <Typography
                    variant="body1"
                    paragraph
                    sx={{
                      color: "#FAF9F6",
                      lineHeight: 1.8,
                      fontSize: { xs: "0.95rem", md: "1rem" },
                    }}
                  >
                    Ra Merchants was founded on the principles that built global
                    trade — trust, verification, and performance. Rooted in
                    Phoenician merchant heritage, our name reflects continuity:
                    from the first sea routes to today’s energy corridors
                    connecting refineries, tank farms, and global buyers.
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#FAF9F6",
                      lineHeight: 1.8,
                      fontSize: { xs: "0.95rem", md: "1rem" },
                    }}
                  >
                    We operate at the intersection of energy and integrity —
                    specializing in refined fuel products such as EN590
                    (Diesel), Jet A1, D6, and LNG. Every trade begins with due
                    diligence and ends with proof of delivery. Our partners
                    include verified mandates, refineries, and vetted
                    intermediaries whose operations have passed our internal
                    compliance and KYC verification process.
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Grid>

          {/* Our Promise Section */}
          <Grid item size={{ xs: 12, md: 6 }}>
            <Box
              ref={(el) => addToRefs(el, 2)}
              sx={{
                transform: elementVisibles[2]
                  ? "translateX(0) scale(1)"
                  : "translateX(50px) scale(0.95)",
                opacity: elementVisibles[2] ? 1 : 0,
                transition: "all 0.6s ease-out",
              }}
            >
              <Card
                sx={{
                  background: "rgba(13, 27, 42, 0.8)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(200, 157, 52, 0.3)",
                  borderRadius: 2,
                  height: "100%",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: elementVisibles[2] ? "translateY(-5px)" : "none",
                    borderColor: "#C89D34",
                    boxShadow: "0 10px 30px rgba(200, 157, 52, 0.2)",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <CheckCircle
                      sx={{
                        color: "#C89D34",
                        fontSize: 32,
                        mr: 2,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.1)",
                          color: "#FAF9F6",
                        },
                      }}
                    />
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{
                        color: "#C89D34",
                        fontSize: { xs: "1.8rem", md: "2.2rem" },
                      }}
                    >
                      Our Promise
                    </Typography>
                  </Box>
                  <List>
                    {[
                      "Conduct comprehensive due diligence on all suppliers, mandates, and buyers before engagement.",
                      "Maintain transparency in every step — from ICPO to CI to Q88 and SGS inspection.",
                      "Protect both sides of the trade through verified documentation and secure banking instruments (MT700, MT760, RWA, or BCL).",
                      "Build long-term partnerships with credible, performing entities — not one-time brokers.",
                      "Uphold our reputation through measurable performance, not speculation or inflated promises.",
                    ].map((point, i) => (
                      <ListItem
                        key={i}
                        sx={{
                          alignItems: "flex-start",
                          py: 1,
                          transition: "all 0.3s ease",
                          "&:hover": {
                            backgroundColor: "rgba(200, 157, 52, 0.06)",
                            transform: "translateX(3px)",
                            borderRadius: 1,
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}>
                          <CheckCircle
                            sx={{
                              color: "#C89D34",
                              fontSize: 20,
                              transition: "all 0.3s ease",
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={point}
                          primaryTypographyProps={{
                            sx: {
                              color: "#FAF9F6",
                              lineHeight: 1.6,
                              fontSize: { xs: "0.95rem", md: "1rem" },
                            },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Box>
          </Grid>

          {/* Our Identity & Vision */}
          <Grid item size={{ xs: 12, md: 6 }} container spacing={3} mt={1}>
            <Grid item size={12}>
              <Box
                ref={(el) => addToRefs(el, 3)}
                sx={{
                  transform: elementVisibles[3]
                    ? "translateY(0) scale(1)"
                    : "translateY(30px) scale(0.95)",
                  opacity: elementVisibles[3] ? 1 : 0,
                  transition: "all 0.5s ease-out",
                }}
              >
                <Card
                  sx={{
                    background: "rgba(200, 157, 52, 0.1)",
                    border: "1px solid rgba(200, 157, 52, 0.2)",
                    borderRadius: 2,
                    p: 3,
                    height: "100%",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      transform: elementVisibles[3]
                        ? "translateY(-3px) scale(1.02)"
                        : "none",
                      borderColor: "#C89D34",
                      background: "rgba(200, 157, 52, 0.15)",
                    },
                  }}
                >
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{
                      color: "#C89D34",
                      fontSize: { xs: "1.3rem", md: "1.5rem" },
                    }}
                    gutterBottom
                  >
                    Our Identity
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#FAF9F6",
                      mb: 2,
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    <strong>Ra:</strong> Symbolizing light, energy, and renewal
                    — the driving force behind global commerce.
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#FAF9F6",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    <strong>Merchants:</strong> The oldest connectors, trusted
                    navigators of the global trade seas.
                  </Typography>
                </Card>
              </Box>
            </Grid>

            <Grid item size={12}>
              <Box
                ref={(el) => addToRefs(el, 4)}
                sx={{
                  transform: elementVisibles[4]
                    ? "translateY(0) scale(1)"
                    : "translateY(30px) scale(0.95)",
                  opacity: elementVisibles[4] ? 1 : 0,
                  transition: "all 0.5s ease-out",
                }}
              >
                <Card
                  sx={{
                    background: "rgba(200, 157, 52, 0.1)",
                    border: "1px solid rgba(200, 157, 52, 0.2)",
                    borderRadius: 2,
                    p: 3,
                    height: "100%",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      transform: elementVisibles[4]
                        ? "translateY(-3px) scale(1.02)"
                        : "none",
                      borderColor: "#C89D34",
                      background: "rgba(200, 157, 52, 0.15)",
                    },
                  }}
                >
                  <Box display="flex" alignItems="center" mb={2}>
                    <Public
                      sx={{
                        color: "#C89D34",
                        mr: 1,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "rotate(15deg) scale(1.1)",
                        },
                      }}
                    />
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      sx={{
                        color: "#C89D34",
                        fontSize: { xs: "1.3rem", md: "1.5rem" },
                      }}
                    >
                      Our Vision
                    </Typography>
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#FAF9F6",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    To be the world's most trusted hub where partners find
                    clarity, integrity, and strength in global commodities
                    trading.
                  </Typography>
                </Card>
              </Box>
            </Grid>
          </Grid>

          {/* Team Section */}
          <Grid item size={12} mt={4}>
            <Box
              ref={(el) => addToRefs(el, 5)}
              sx={{
                transform: elementVisibles[5]
                  ? "translateY(0)"
                  : "translateY(30px)",
                opacity: elementVisibles[5] ? 1 : 0,
                transition: "all 0.6s ease-out",
              }}
            >
              <Box mb={4}>
                <Typography
                  textAlign={"center"}
                  variant="h3"
                  fontWeight="bold"
                  sx={{
                    color: "#C89D34",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  Team Members
                </Typography>
                <Typography
                  textAlign={"center"}
                  variant="h6"
                  sx={{
                    color: "#FAF9F6",
                    fontSize: { xs: "1rem", md: "1.2rem" },
                  }}
                >
                  The trusted guides of your trade journey
                </Typography>
              </Box>
            </Box>

            <Grid container spacing={3} justifyContent="center">
              {/* Team Member 1 */}
              <Grid item size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  ref={(el) => addToRefs(el, 6)}
                  sx={{
                    transform: elementVisibles[6]
                      ? "translateY(0) scale(1)"
                      : "translateY(40px) scale(0.9)",
                    opacity: elementVisibles[6] ? 1 : 0,
                    transition: "all 0.5s ease-out",
                    height: "100%",
                    display: "flex",
                  }}
                >
                  <Card
                    sx={{
                      background: "rgba(13, 27, 42, 0.9)",
                      border: "1px solid rgba(200, 157, 52, 0.3)",
                      borderRadius: 2,
                      textAlign: "center",
                      p: 3,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.4s ease-in-out",
                      "&:hover": {
                        transform: elementVisibles[6]
                          ? "translateY(-12px) scale(1.03)"
                          : "none",
                        borderColor: "#C89D34",
                        boxShadow: "0 15px 40px rgba(200, 157, 52, 0.25)",
                        "& .avatar-glow": {
                          boxShadow: "0 0 20px rgba(200, 157, 52, 0.5)",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: 120,
                        height: 120,
                        margin: "0 auto 20px",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src="/company/Member1.jpg"
                        alt="Cody Pritchett"
                        fill
                        sizes="120px"
                        style={{
                          objectFit: "cover",
                          borderRadius: "50%",
                          border: "3px solid #C89D34",
                        }}
                        className="avatar-glow"
                        onLoad={() => handleImageLoad("team1")}
                        onError={() => handleImageLoad("team1")}
                      />
                    </Box>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        color: "#C89D34",
                        fontSize: { xs: "1.1rem", md: "1.2rem" },
                        flexShrink: 0,
                      }}
                    >
                      Cody Pritchett
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#FAF9F6",
                        mb: 1,
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        flexShrink: 0,
                      }}
                    >
                      Founder & CEO
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#FAF9F6",
                        mb: 1,
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        lineHeight: 1.5,
                        fontStyle: "italic",
                        flexGrow: 1,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Cody Pritchett is a lifelong entrepreneur with a passion
                      for building relationships and creating opportunity. He
                      first entered the energy sector through his bitcoin mining
                      company, where he brokered power and energy deals to
                      support large-scale operations. That experience opened the
                      door to the global oil industry, where he has since found
                      his true home.
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#FAF9F6",
                        mb: 2,
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        lineHeight: 1.5,
                        fontStyle: "italic",
                        flexGrow: 1,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      As founder of Ra Merchants, Cody brings together his
                      background in business building with a deep network across
                      the energy sector. He thrives on connecting buyers and
                      sellers, building trust, and fostering partnerships that
                      last. For Cody, every deal is more than a transaction—it’s
                      about people, integrity, and creating value on both sides.
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(250, 249, 246, 0.7)",
                        fontSize: { xs: "0.7rem", md: "0.8rem" },
                        transition: "all 0.3s ease",
                        flexShrink: 0,
                        "&:hover": {
                          color: "#C89D34",
                        },
                      }}
                    >
                      cody@ramerchants.com
                    </Typography>
                  </Card>
                </Box>
              </Grid>

              {/* Team Member 2 */}
              <Grid item size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  ref={(el) => addToRefs(el, 7)}
                  sx={{
                    transform: elementVisibles[7]
                      ? "translateY(0) scale(1)"
                      : "translateY(40px) scale(0.9)",
                    opacity: elementVisibles[7] ? 1 : 0,
                    transition: "all 0.5s ease-out",
                    height: "100%",
                    display: "flex",
                  }}
                >
                  <Card
                    sx={{
                      background: "rgba(13, 27, 42, 0.9)",
                      border: "1px solid rgba(200, 157, 52, 0.3)",
                      borderRadius: 2,
                      textAlign: "center",
                      p: 3,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.4s ease-in-out",
                      "&:hover": {
                        transform: elementVisibles[7]
                          ? "translateY(-12px) scale(1.03)"
                          : "none",
                        borderColor: "#C89D34",
                        boxShadow: "0 15px 40px rgba(200, 157, 52, 0.25)",
                        "& .avatar-glow": {
                          boxShadow: "0 0 20px rgba(200, 157, 52, 0.5)",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: 120,
                        height: 120,
                        margin: "0 auto 20px",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src="/company/Member2.jpg"
                        alt="Spencer Sorensen"
                        fill
                        sizes="120px"
                        style={{
                          objectFit: "cover",
                          borderRadius: "50%",
                          border: "3px solid #C89D34",
                        }}
                        className="avatar-glow"
                        onLoad={() => handleImageLoad("team2")}
                        onError={() => handleImageLoad("team2")}
                      />
                    </Box>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        color: "#C89D34",
                        fontSize: { xs: "1.1rem", md: "1.2rem" },
                        flexShrink: 0,
                      }}
                    >
                      Spencer Sorensen
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#FAF9F6",
                        mb: 1,
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        flexShrink: 0,
                      }}
                    >
                      Head of Partnerships
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#FAF9F6",
                        mb: 2,
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        lineHeight: 1.5,
                        fontStyle: "italic",
                        flexGrow: 1,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Spencer Sorensen completed his undergraduate studies in
                      Psychology and is pursuing a Master’s in Clinical Mental
                      Health Counseling, giving him a strong foundation in
                      communication, trust, and human behavior. He previously
                      served as Chief Relationship Officer at Tribehouse,
                      leading leadership retreats and events that built
                      strategic partnerships. Having lived and traveled
                      throughout Africa, the Middle East, Europe, and Asia,
                      Spencer brings a global perspective and a people focused
                      approach to oil and gas brokerage, committed to fair,
                      honest trade and building trust across the world.
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(250, 249, 246, 0.7)",
                        fontSize: { xs: "0.7rem", md: "0.8rem" },
                        transition: "all 0.3s ease",
                        flexShrink: 0,
                        "&:hover": {
                          color: "#C89D34",
                        },
                      }}
                    >
                      spencer@ramerchants.com
                    </Typography>
                  </Card>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Add CSS animations */}
      <style jsx global>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </Box>
  );
}
