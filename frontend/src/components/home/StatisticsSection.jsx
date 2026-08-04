// src/components/home/StatisticsSection.jsx

import { Container, Row, Col } from "react-bootstrap";
import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import GroupsIcon from "@mui/icons-material/Groups";
import SchoolIcon from "@mui/icons-material/School";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const statistics = [
  {
    title: "Courses",
    value: "25+",
    icon: <MenuBookIcon fontSize="large" />,
    color: "#1976d2",
  },
  {
    title: "Students",
    value: "1,500+",
    icon: <GroupsIcon fontSize="large" />,
    color: "#2e7d32",
  },
  {
    title: "Instructors",
    value: "10+",
    icon: <SchoolIcon fontSize="large" />,
    color: "#f57c00",
  },
  {
    title: "Success Rate",
    value: "98%",
    icon: <EmojiEventsIcon fontSize="large" />,
    color: "#8e24aa",
  },
];

function StatisticsSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#ffffff", // Matches other light sections (or use #f8fafc)
      }}
    >
      <Container>
        {/* Heading */}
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
            Our Learning Impact
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
            }}
          >
            Empowering learners through quality education.
          </Typography>
        </Box>

        {/* Statistics Grid */}
        <Row className="g-4">
          {statistics.map((item) => (
            <Col lg={3} md={6} key={item.title}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  textAlign: "center",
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
                    alignItems: "center",
                  }}
                >
                  {/* Icon Avatar */}
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: `${item.color}15`,
                      color: item.color,
                      mb: 2.5,
                      borderRadius: 3,
                    }}
                  >
                    {item.icon}
                  </Avatar>

                  {/* Value */}
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "2.25rem", md: "2.5rem" },
                      color: "#0f172a",
                      mb: 1,
                    }}
                  >
                    {item.value}
                  </Typography>

                  {/* Title */}
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: "text.secondary",
                      fontWeight: 500,
                    }}
                  >
                    {item.title}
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

export default StatisticsSection;