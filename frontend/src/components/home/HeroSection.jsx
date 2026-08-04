import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import StarIcon from "@mui/icons-material/Star";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundImage: `linear-gradient(
          to bottom,
          rgba(15, 23, 42, 0.75) 0%,
          rgba(15, 23, 42, 0.85) 100%
        ), url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#ffffff",
      }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={10} xl={8}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Badge */}
              <Chip
                icon={<SchoolIcon sx={{ color: "#60a5fa !important" }} />}
                label="Trusted by 1000+ Students"
                sx={{
                  mb: 2.5,
                  fontWeight: 600,
                  color: "#ffffff",
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              />

              {/* Title */}
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
                  lineHeight: 1.15,
                  mb: 2,
                  color: "#ffffff",
                }}
              >
                Learn Without{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(90deg, #38bdf8, #818cf8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Limits
                </Box>
              </Typography>

              {/* Subtitle */}
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.85)",
                  fontWeight: 400,
                  fontSize: { xs: "1rem", sm: "1.15rem" },
                }}
              >
                Master Web Development, Programming, and UI/UX Design through
                industry-focused courses, expert instructors, and real-world projects.
              </Typography>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                  mb: 4,
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Button
                  component={Link}
                  to="/courses"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 600,
                    backgroundColor: "#2563eb",
                    "&:hover": { backgroundColor: "#1d4ed8" },
                    boxShadow: "0 10px 20px -5px rgba(37, 99, 235, 0.5)",
                  }}
                >
                  Explore Courses
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PlayCircleOutlinedIcon />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "#ffffff",
                    borderColor: "rgba(255, 255, 255, 0.4)",
                    backdropFilter: "blur(4px)",
                    "&:hover": {
                      borderColor: "#ffffff",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    },
                  }}
                >
                  Watch Demo
                </Button>
              </Stack>

              {/* Ratings Card */}
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  p: 1.5,
                  px: 2.5,
                  borderRadius: 3,
                  bgcolor: "rgba(15, 23, 42, 0.6)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AvatarGroup max={4}>
                  <Avatar alt="User 1" src="https://i.pravatar.cc/150?img=3" />
                  <Avatar alt="User 2" src="https://i.pravatar.cc/150?img=4" />
                  <Avatar alt="User 3" src="https://i.pravatar.cc/150?img=5" />
                  <Avatar alt="User 4" src="https://i.pravatar.cc/150?img=8" />
                </AvatarGroup>

                <Box sx={{ textAlign: "left" }}>
                  <Stack direction="row"
				   sx={{alignItems:"center"}}  spacing={0.5}>
                    <StarIcon sx={{ color: "#f59e0b", fontSize: "1.1rem" }} />
                    <Typography variant="subtitle2" fontWeight={700} color="#ffffff">
                      4.9 Rating
                    </Typography>
                  </Stack>
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                  >
                    from 1000+ Students
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Col>
        </Row>
      </Container>
    </Box>
  );
}

export default HeroSection;