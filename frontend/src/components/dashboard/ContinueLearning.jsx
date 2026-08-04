// src/components/dashboard/ContinueLearning.jsx

import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function ContinueLearning({ course }) {
  // Empty State
  if (!course) {
    return (
      <Card
        elevation={0}
        sx={{
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "#ffffff",
        }}
      >
        <CardContent sx={{ p: 4, textAlign: "center" }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
          >
            Continue Learning
          </Typography>

          <Typography variant="body2" color="text.secondary">
            You haven't enrolled in any active courses yet.
          </Typography>

          <Button
            component={Link}
            to="/courses"
            variant="contained"
            size="large"
            sx={{
              mt: 3,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Browse Courses
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Active Learning State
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
      <Box
        sx={{
          display: { xs: "block", md: "flex" },
          alignItems: "stretch",
        }}
      >
        <CardMedia
          component="img"
          image={course.image || "https://placehold.co/350x220"}
          alt={course.title}
          sx={{
            width: { xs: "100%", md: 300 },
            height: { xs: 200, md: "auto" },
            objectFit: "cover",
          }}
        />

        <CardContent
          sx={{
            flex: 1,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0f172a",
              mb: 0.5,
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
            }}
          >
            {course.title}
          </Typography>

          {course.instructor?.name && (
            <Typography variant="body2" color="text.secondary">
              Instructor: {course.instructor.name}
            </Typography>
          )}

          {/* Chips */}
          <Stack direction="row" spacing={1} sx={{ mt: 2, mb: 3 }}>
            {course.category && (
              <Chip
                label={course.category}
                size="small"
                color="primary"
                sx={{ fontWeight: 600, borderRadius: 2 }}
              />
            )}
            {course.level && (
              <Chip
                label={course.level}
                size="small"
                variant="outlined"
                sx={{ fontWeight: 600, borderRadius: 2 }}
              />
            )}
          </Stack>

          {/* Progress Bar */}
          <Box sx={{ width: "100%", mb: 3 }}>
            <Stack
              direction="row"
              sx={{ mb: 1, justifyContent:"space-between", alignItems:"center" }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Course Progress
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontWeight: 700 }}
              >
                {course.progress || 0}%
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={course.progress || 0}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: "rgba(0, 0, 0, 0.08)",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 4,
                },
              }}
            />
          </Box>

          {/* Action Button */}
          <Box>
            <Button
              component={Link}
              to={`/courses/${course._id}`}
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                py: 1,
              }}
            >
              Continue Learning
            </Button>
          </Box>
        </CardContent>
      </Box>
    </Card>
  );
}

export default ContinueLearning;