// src/components/Footer.jsx

import { Link as RouterLink } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  Avatar,
  Box,
  Divider,
  Link as MuiLink,
  Stack,
  Typography,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0f172a", 
        color: "#ffffff",
        pt: { xs: 8, md: 10 },
        pb: 4,
        mt: "auto",
      }}
    >
      <Container>
        <Row className="g-4 mb-5">
          {/* Brand Column */}
          <Col lg={4} md={6}>
            <Box sx={{ pr: { lg: 3 } }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#ffffff",
                  mb: 2,
                  letterSpacing: "-0.5px",
                }}
              >
                EduNova
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255, 255, 255, 0.7)",
                  lineHeight: 1.7,
                  fontSize: "0.95rem",
                }}
              >
                Learn new skills, build real-world projects, and grow your
                career with industry-focused online courses taught by expert
                instructors.
              </Typography>
            </Box>
          </Col>

          {/* Quick Links Column */}
          <Col lg={4} md={6}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#ffffff",
                mb: 2.5,
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={1.5}>
              {[
                { label: "Home", path: "/" },
                { label: "Courses", path: "/courses" },
                { label: "Login", path: "/login" },
                { label: "Register", path: "/register" },
              ].map((link) => (
                <MuiLink
                  key={link.label}
                  component={RouterLink}
                  to={link.path}
                  underline="none"
                  sx={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: "0.925rem",
                    fontWeight: 500,
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      color: "#60a5fa",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  {link.label}
                </MuiLink>
              ))}
            </Stack>
          </Col>

          {/* Contact Details Column */}
          <Col lg={4} md={12}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#ffffff",
                mb: 2.5,
              }}
            >
              Contact Us
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "rgba(37, 99, 235, 0.2)",
                    color: "#60a5fa",
                  }}
                >
                  <EmailIcon fontSize="small" />
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.925rem" }}
                >
                  support@elearning.com
                </Typography>
              </Stack>

              <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "rgba(37, 99, 235, 0.2)",
                    color: "#60a5fa",
                  }}
                >
                  <PhoneIcon fontSize="small" />
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.925rem" }}
                >
                  +91 98765 43210
                </Typography>
              </Stack>

              <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "rgba(37, 99, 235, 0.2)",
                    color: "#60a5fa",
                  }}
                >
                  <LocationOnIcon fontSize="small" />
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.925rem" }}
                >
                  Chennai, Tamil Nadu, India
                </Typography>
              </Stack>
            </Stack>
          </Col>
        </Row>

        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)", mb: 3 }} />

        {/* Bottom Copyright Strip */}
        <Box sx={{ textAlign: "center" }}>
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255, 255, 255, 0.5)",
              fontSize: "0.85rem",
            }}
          >
            © {currentYear} EduNova E-Learning Platform. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;