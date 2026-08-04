// src/components/home/Testimonials.jsx

import { Container, Row, Col } from "react-bootstrap";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Rating,
  Typography,
} from "@mui/material";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Full Stack Developer",
    rating: 4,
    review:
      "The MERN Stack course was well structured and helped me build real-world projects. I gained confidence and landed my first developer job.",
  },
  {
    name: "Priya Nair",
    role: "UI/UX Designer",
    rating: 4,
    review:
      "The UI/UX Design course explained every concept clearly. The hands-on assignments improved my portfolio significantly.",
  },
  {
    name: "Arjun Kumar",
    role: "Frontend Developer",
    rating: 5,
    review:
      "Excellent instructors, practical examples, and project-based learning. Highly recommended for beginners and professionals.",
  },
];

function Testimonials() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "#f8fafc", 
      }}
    >
      <Container>
        {/* Section Heading */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 5, md: 7 },
            maxWidth: 600,
            mx: "auto",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "2.75rem" },
              color: "#0f172a",
              mb: 1.5,
            }}
          >
            What Our Students Say
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
            }}
          >
            Thousands of learners have transformed their careers with EduNova.
          </Typography>
        </Box>

        {/* Testimonials Grid */}
        <Row className="g-4">

          {testimonials.map((item) => (

            <Col lg={4} md={6} key={item.name}>

              <Card
                elevation={15}
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "#ffffff",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow:
                      "1 20px 25px -5px rgba(0,0,0,0.08), 1 8px 10px -6px rgba(0,0,0,0.04)",
                    borderColor: "transparent",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 4,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  {/* Rating Stars */}
                  <Rating
                    value={item.rating}
                    readOnly
                    sx={{ color: "#f59e0b", mb: 2 }}
                  />

                  {/* Review Quote */}
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                      mb: 3,
                      lineHeight: 1.7,
                      fontSize: "0.95rem",
                      fontStyle: "italic",
                      flexGrow: 1,
                    }}
                  >
                    "{item.review}"
                  </Typography>

                  {/* User Info */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      pt: 2,
                      borderTop: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        fontWeight: 700,
                        width: 44,
                        height: 44,
                      }}
                    >
                      {item.name.charAt(0)}
                    </Avatar>

                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          color: "#0f172a",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </Typography>

                      <Typography variant="body2" color="text.secondary">
                        {item.role}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Box>
  );
}

export default Testimonials;