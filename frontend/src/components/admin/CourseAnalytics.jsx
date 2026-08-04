import { Card, CardContent, Grid, Typography } from "@mui/material";

function CourseAnalytics(){

    return(

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    mb={3}
                    fontWeight={700}
                >

                    Course Analytics

                </Typography>

                <Grid container spacing={3}>

                    <Grid item xs={12} md={4}>

                        <Typography variant="h4">

                            18

                        </Typography>

                        <Typography>

                            Total Courses

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={4}>

                        <Typography variant="h4">

                            425

                        </Typography>

                        <Typography>

                            Enrollments

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={4}>

                        <Typography variant="h4">

                            250

                        </Typography>

                        <Typography>

                            Students

                        </Typography>

                    </Grid>

                </Grid>

            </CardContent>

        </Card>

    );

}

export default CourseAnalytics;