import { Container, Row, Col } from "react-bootstrap";
import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";

const features = [
  {
    title: "Expert Instructors",
    description:
      "Learn from experienced professionals with real industry knowledge.",
    icon: <SchoolIcon fontSize="large" />,
    color: "#1976d2",
  },
  {
    title: "Hands-on Projects",
    description:
      "Build practical applications that strengthen your portfolio.",
    icon: <LaptopMacIcon fontSize="large" />,
    color: "#2e7d32",
  },
  {
    title: "Industry Certificate",
    description:
      "Receive certificates to showcase your skills and achievements.",
    icon: <WorkspacePremiumIcon fontSize="large" />,
    color: "#f57c00",
  },
  {
    title: "Flexible Learning",
    description:
      "Study anytime, anywhere at your own pace on any device.",
    icon: <AccessTimeFilledIcon fontSize="large" />,
    color: "#8e24aa",
  },
];

function WhyChooseUs() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#ffffff",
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
            Why Choose EduNova?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
            }}
          >
            Everything you need to become industry ready.
          </Typography>
        </Box>

        {/* Feature Cards Grid */}
        <Row className="g-4">
          {features.map((feature) => (
            <Col lg={3} md={6} key={feature.title}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  textAlign: "center",
                  borderRadius: 4,
                  border: "1px solid",
                  borderColor: "divider",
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
                    alignItems: "center",
                  }}
                >
                  {/* Icon Avatar Badge */}
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: `${feature.color}15`,
                      color: feature.color,
                      mb: 3,
                      borderRadius: 3,
                    }}
                  >
                    {feature.icon}
                  </Avatar>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "#0f172a",
                      mb: 1.5,
                    }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.6,
                      fontSize: "0.925rem",
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Box>
  );
}

export default WhyChooseUs;