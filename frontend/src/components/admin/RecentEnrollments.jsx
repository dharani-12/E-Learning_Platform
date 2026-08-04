import {
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

const enrollments = [
  {
    id: 1,
    student: "John",
    course: "React Development",
    date: "15 Jul 2026",
    status: "Active",
  },
  {
    id: 2,
    student: "Dharani",
    course: "Node.js",
    date: "14 Jul 2026",
    status: "Active",
  },
  {
    id: 3,
    student: "Priya",
    course: "UI/UX",
    date: "12 Jul 2026",
    status: "Active",
  },
];

function RecentEnrollments() {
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

        <TableContainer>
          <Table size="medium">

            <TableHead>

              <TableRow sx={{ bgcolor: "#f8fafc" }}>

                <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                  Student
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                  Course
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                  Date
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                  Status
                </TableCell>
                
              </TableRow>
            </TableHead>

            <TableBody>
              {enrollments.map((item) => (
                <TableRow
                  key={item.id}
                  hover
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell sx={{ fontWeight: 600, color: "#0f172a" }}>
                    {item.student}
                  </TableCell>

                  <TableCell color="text.secondary">
                    {item.course}
                  </TableCell>

                  <TableCell color="text.secondary">
                    {item.date}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={item.status}
                      color={
                        item.status === "Active" || item.status === "Completed"
                          ? "success"
                          : item.status === "Cancelled"
                          ? "error"
                          : "default"
                      }
                      size="small"
                      sx={{ fontWeight: 600, borderRadius: 2 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default RecentEnrollments;