// src/components/dashboard/RecentEnrollments.jsx

import { Link } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function RecentEnrollments({ enrollments = [] }) {
  // Empty State
  if (!enrollments || enrollments.length === 0) {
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
            Recent Enrollments
          </Typography>

          <Typography variant="body2" color="text.secondary">
            You haven't enrolled in any courses yet.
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

  // List View State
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
          Recent Enrollments
        </Typography>

        {enrollments.map((enrollment, index) => {
          const course = enrollment.courseId || {};
          const isLast = index === enrollments.length - 1;

          return (
            <Box key={enrollment._id || index}>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", md: "center" },
                }}
              >
                {/* Course Details Info */}
                <Stack direction="row" spacing={2} sx={{alignItems:"center"}} >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "rgba(37, 99, 235, 0.1)",
                      color: "primary.main",
                      borderRadius: 3,
                    }}
                  >
                    <MenuBookIcon />
                  </Avatar>

                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}
                    >
                      {course.title || "Untitled Course"}
                    </Typography>

                    {course.instructor?.name && (
                      <Typography variant="body2" color="text.secondary">
                        Instructor: {course.instructor.name}
                      </Typography>
                    )}

                    <Typography variant="caption" color="text.secondary">
                      Enrolled:{" "}
                      {enrollment.enrolledDate
                        ? new Date(enrollment.enrolledDate).toLocaleDateString()
                        : "N/A"}
                    </Typography>
                  </Box>
                </Stack>

                {/* Status Chips & Action Button */}
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{
                    width: { xs: "100%", md: "auto" },
                    justifyContent: { xs: "space-between", md: "flex-end" },
                    pt: { xs: 1, md: 0 }, alignItems:"center"
                  }}
                >
                  {course.category && (
                    <Chip
                      label={course.category}
                      size="small"
                      color="primary"
                      sx={{ fontWeight: 600, borderRadius: 2 }}
                    />
                  )}

                  {enrollment.status && (
                    <Chip
                      label={enrollment.status}
                      size="small"
                      color={
                        enrollment.status === "Active" ||
                        enrollment.status === "Completed"
                          ? "success"
                          : "default"
                      }
                      sx={{ fontWeight: 600, borderRadius: 2 }}
                    />
                  )}

                  <Button
                    component={Link}
                    to={`/courses/${course._id}`}
                    endIcon={<ArrowForwardIcon />}
                    size="small"
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 600,
                    }}
                  >
                    View
                  </Button>
                </Stack>
              </Stack>

              {!isLast && <Divider sx={{ my: 2.5 }} />}
            </Box>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default RecentEnrollments;