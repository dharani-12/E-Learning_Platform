// src/components/dashboard/QuickActions.jsx

import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import HomeIcon from "@mui/icons-material/Home";

const actions = [
  {
    title: "Browse Courses",
    description: "Discover new courses",
    icon: <MenuBookIcon fontSize="medium" />,
    color: "#1976d2",
    path: "/courses",
  },
  {
    title: "My Courses",
    description: "Continue your learning",
    icon: <SchoolIcon fontSize="medium" />,
    color: "#2e7d32",
    path: "/my-courses",
  },
  {
    title: "Profile",
    description: "Manage your account",
    icon: <PersonIcon fontSize="medium" />,
    color: "#8e24aa",
    path: "/profile",
  },
  {
    title: "Home",
    description: "Back to homepage",
    icon: <HomeIcon fontSize="medium" />,
    color: "#f57c00",
    path: "/",
  },
];

function QuickActions() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "#ffffff",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#0f172a",
            mb: 3,
          }}
        >
          Quick Actions
        </Typography>

        <Container fluid className="px-0">
          <Row className="g-3">
            {actions.map((action) => (
              <Col xs={12} sm={6} key={action.title}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      borderColor: action.color,
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  <CardActionArea
                    component={Link}
                    to={action.path}
                    sx={{ p: 2 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          bgcolor: `${action.color}15`,
                          color: action.color,
                        }}
                      >
                        {action.icon}
                      </Avatar>

                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontWeight: 700,
                            color: "#0f172a",
                            lineHeight: 1.2,
                          }}
                        >
                          {action.title}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block", mt: 0.5 }}
                        >
                          {action.description}
                        </Typography>
                      </Box>
                    </Box>
                  </CardActionArea>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </CardContent>
    </Card>
  );
}

export default QuickActions;