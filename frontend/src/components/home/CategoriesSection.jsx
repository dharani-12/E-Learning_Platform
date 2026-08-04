import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import LanguageIcon from "@mui/icons-material/Language";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const categories = [
  {
    title: "Web Development",
    description:
      "Build responsive websites and full-stack web applications using modern technologies.",
    courses: 12,
    color: "#1976d2",
    icon: <LanguageIcon fontSize="medium" />,
  },
  {
    title: "Programming",
    description:
      "Master JavaScript, Python, Java, C++, data structures and backend development.",
    courses: 18,
    color: "#2e7d32",
    icon: <CodeIcon fontSize="medium" />,
  },
  {
    title: "UI/UX Designing",
    description:
      "Learn Figma, user research, wireframing and modern interface design principles.",
    courses: 8,
    color: "#8e24aa",
    icon: <BrushIcon fontSize="medium" />,
  },
];

function CategoriesSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#f8fafc",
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
            Explore Categories
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
            }}
          >
            Choose your learning path and build industry-ready skills.
          </Typography>
        </Box>

        {/* React Bootstrap Grid */}
        <Row className="g-4">
          {categories.map((category) => (
            <Col lg={4} md={6} key={category.title}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "#ffffff",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow:
                      "0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04)",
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
                  {/* Category Icon */}
                  <Avatar
                    sx={{
                      bgcolor: `${category.color}15`,
                      color: category.color,
                      width: 56,
                      height: 56,
                      mb: 3,
                      borderRadius: 3,
                    }}
                  >
                    {category.icon}
                  </Avatar>

                  {/* Title & Description */}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: "#0f172a",
                      mb: 1.5,
                    }}
                  >
                    {category.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 3,
                      lineHeight: 1.6,
                      fontSize: "0.95rem",
                      flexGrow: 1, // Pushes content below to the bottom
                    }}
                  >
                    {category.description}
                  </Typography>

                  {/* Course Badge */}
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 3,
                    }}
                  >
                    <Chip
                      label={`${category.courses} Courses`}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        backgroundColor: `${category.color}10`,
                        color: category.color,
                        borderRadius: 2,
                      }}
                    />
                  </Stack>

                  {/* Action Button */}
                  <Button
                    component={Link}
                    to="/courses"
                    fullWidth
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      py: 1.2,
                      borderRadius: 2.5,
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      boxShadow: "none",
                      backgroundColor: category.color,
                      "&:hover": {
                        backgroundColor: category.color,
                        filter: "brightness(0.9)",
                        boxShadow: `0 8px 16px -4px ${category.color}50`,
                      },
                    }}
                  >
                    Explore
                  </Button>
                </CardContent>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Box>
  );
}

export default CategoriesSection;