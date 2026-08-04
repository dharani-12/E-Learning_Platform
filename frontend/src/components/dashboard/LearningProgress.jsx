import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function LearningProgress({ courses = [] }) {
  // Empty State
  if (!courses || courses.length === 0) {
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
            Learning Progress
          </Typography>

          <Typography variant="body2" color="text.secondary">
            No active learning progress yet.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  // Active Progress List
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
          Learning Progress
        </Typography>

        {courses.map((course, index) => {
          const progress = course.progress || 0;
          const isLast = index === courses.length - 1;

          return (
            <Box key={course._id || index} sx={{ mb: isLast ? 0 : 3.5 }}>
              {/* Header Info & Badge */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  mb: 1.5,
                }}
              >
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}
                  >
                    {course.title || "Untitled Course"}
                  </Typography>

                  {course.category && (
                    <Typography variant="body2" color="text.secondary">
                      {course.category}
                    </Typography>
                  )}
                </Box>

                <Chip
                  label={`${progress}% Completed`}
                  size="small"
                  color={progress >= 80 ? "success" : "primary"}
                  sx={{ fontWeight: 600, borderRadius: 2 }}
                />
              </Stack>

              {/* Progress Bar */}
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: "rgba(0, 0, 0, 0.08)",
                  mb: 2,
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 4,
                  },
                }}
              />

              {/* Continue Button */}
              <Button
                component={Link}
                to={`/courses/${course._id}`}
                endIcon={<ArrowForwardIcon />}
                size="small"
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  p: 0,
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                Continue Learning
              </Button>
            </Box>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default LearningProgress;