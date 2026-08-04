// src/pages/NotFound.jsx

import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Box, Button, Paper, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";

function NotFound() {
    return (
        <Box
            component="main"
            sx={{
                
                bgcolor: "#f8fafc",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
            }}
        >
            <Container>
                <Row className="justify-content-center">
                    <Col lg={6} md={8} sm={10}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 4, md: 6 },
                                textAlign: "center",
                                borderRadius: 4,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "#ffffff",
                            }}
                        >
                            {/* 404 Animated GIF */}
                            <Box
                                component="img"
                                src="https://i.pinimg.com/originals/a8/12/1a/a8121abee959e18cbad25ad4046f76d8.gif"
                                alt="404 Page Not Found"
                                sx={{
                                    maxWidth: "100%",
                                    height: "auto",
                                    maxHeight: 260,
                                    mb: 3,
                                    borderRadius: 3,
                                }}
                            />

                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: "#0f172a",
                                    mb: 1,
                                    fontSize: { xs: "1.75rem", sm: "2.25rem" },
                                }}
                            >
                                Page Not Found
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ mb: 4, maxWidth: 420, mx: "auto" }}
                            >
                                Sorry, the page you are looking for doesn't exist,
                                was removed, or may have been moved.
                            </Typography>

                            <Button
                                component={Link}
                                to="/"
                                variant="contained"
                                size="large"
                                startIcon={<HomeIcon />}
                                sx={{
                                    borderRadius: 2.5,
                                    px: 4,
                                    py: 1.2,
                                    textTransform: "none",
                                    fontWeight: 700,
                                }}
                            >
                                Back to Home
                            </Button>
                        </Paper>
                    </Col>
                </Row>
            </Container>
        </Box>
    );
}

export default NotFound;