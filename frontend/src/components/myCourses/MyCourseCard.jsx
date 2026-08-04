// src/components/myCourses/MyCourseCard.jsx

import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

function MyCourseCard({ enrollment = {}, onCancel }) {
  const course = enrollment.courseId || {};
  const progress = enrollment.progress || 0;

  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
          borderColor: "transparent",
        },
      }}
    >
      {/* Course Image */}
      <CardMedia
        component="img"
        height="180"
        image={
          course.image ||
          "https://placehold.co/600x350?text=Course"
        }
        alt={course.title || "Course"}
        sx={{ objectFit: "cover" }}
      />

      {/* Content */}
      <CardContent
        sx={{
          flexGrow: 1,
          p: 3,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#0f172a",
            mb: 0.5,
            lineHeight: 1.3,
          }}
        >
          {course.title || "Untitled Course"}
        </Typography>

        {course.instructor?.name && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Instructor: {course.instructor.name}
          </Typography>
        )}

        {/* Categories / Chips */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ mb: 3, flexWrap: "wrap", gap: 0.5 }}
        >
          {course.category && (
            <Chip
              label={course.category}
              color="primary"
              size="small"
              sx={{ fontWeight: 600, borderRadius: 2 }}
            />
          )}

          {course.level && (
            <Chip
              label={course.level}
              variant="outlined"
              size="small"
              sx={{ fontWeight: 600, borderRadius: 2 }}
            />
          )}
        </Stack>

        {/* Progress Section */}
        <Box sx={{ mt: "auto", width: "100%" }}>
          <Stack
            direction="row"
            sx={{ mb: 1, justifyContent:"space-between", alignItems:"center" }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Progress
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 700 }}
            >
              {progress}%
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progress}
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
      </CardContent>

      {/* Actions */}
      <CardActions
        sx={{
          flexDirection: "column",
          alignItems: "stretch",
          gap: 1.5,
          p: 3,
          pt: 0,
        }}
      >
        {/* Primary Action Button */}
        <Button
          component={Link}
          to={`/learn/${course._id}`}
          variant="contained"
          fullWidth
          startIcon={<PlayCircleOutlineIcon />}
          sx={{
            py: 1,
            borderRadius: 2.5,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        >
          Continue Learning
        </Button>

        {/* Secondary Buttons */}
        <Stack direction="row" spacing={1.5} sx={{ width: "100%" }}>
          <Button
            component={Link}
            to={`/courses/${course._id}`}
            variant="outlined"
            fullWidth
            startIcon={<VisibilityOutlinedIcon />}
            sx={{
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Details
          </Button>

          <Button
            color="error"
            variant="outlined"
            fullWidth
            startIcon={<CancelOutlinedIcon />}
            onClick={() => onCancel && onCancel(enrollment)}
            sx={{
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
        </Stack>
      </CardActions>
    </Card>
  );
}

export default MyCourseCard;