// src/components/home/CTASection.jsx

import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Box, Button, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function CTASection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#ffffff", 
        }}
    >
      <Container>
        <Box
          sx={{
            textAlign: "center",
            maxWidth: "100%",
            mx: "auto",
            p: { xs: 4, sm: 6, md: 8 },
            borderRadius: 5,
            background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
            border: "1px solid",
            borderColor: "#dbeafe",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "2.75rem" },
              mb: 2,
              color: "#0f172a",
            }}
          >
            Ready to Start Your Learning Journey?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
              mb: 4,
              lineHeight: 1.6,
            }}
          >
            Join thousands of students learning Web Development, Programming,
            and UI/UX Design through practical, industry-focused courses.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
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
                fontWeight: 600,
                fontSize: "1rem",
                backgroundColor: "#2563eb",
                "&:hover": { backgroundColor: "#1d4ed8" },
                boxShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.3)",
              }}
            >
              Explore Courses
            </Button>

            <Button
              component={Link}
              to="/register"
              variant="outlined"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1rem",
                borderColor: "#2563eb",
                color: "#2563eb",
                "&:hover": {
                  borderColor: "#1d4ed8",
                  transform: "inherit",
                  backgroundColor: "rgba(37, 99, 235, 0.04)",
                },
              }}
            >
              Register Now
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default CTASection;