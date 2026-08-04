import { Link } from "react-router-dom";

import {
    Button,
    Card,
    CardContent,
    Stack,
    Typography,
} from "@mui/material";

function QuickAdminActions(){

    return(

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    mb={3}
                    fontWeight={700}
                >

                    Quick Actions

                </Typography>

                <Stack
                    direction={{
                        xs:"column",
                        sm:"row"
                    }}
                    spacing={2}
                >

                    <Button
                        component={Link}
                        to="/admin/courses"
                        variant="contained"
                    >

                        Manage Courses

                    </Button>

                    <Button
                        component={Link}
                        to="/admin/users"
                        variant="contained"
                    >

                        Manage Users

                    </Button>

                    <Button
                        component={Link}
                        to="/admin/enrollments"
                        variant="contained"
                    >

                        Enrollments

                    </Button>

                </Stack>

            </CardContent>

        </Card>

    );

}

export default QuickAdminActions;