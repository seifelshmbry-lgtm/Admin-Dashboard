import React from "react";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
import Button from "@mui/material/Button";
import { DownloadOutlined } from "@mui/icons-material";
import { Box, Stack, useTheme } from "@mui/material";
import Header from "../../Header";

const Dashboard = () => {
    const theme = useTheme();
    
    const handleDownload = () => {
        console.log("Downloading reports...");
    };

    return (
        <Box sx={{ width: "100%" }}>
            <Stack 
                direction={{ xs: "column", sm: "row" }} 
                justifyContent="space-between" 
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                mb={3}
            >
                <Header
                    isDashboard={true}
                    title="DASHBOARD"
                    subTitle="Welcome to your dashboard"
                />

                <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                    <Button
                        onClick={handleDownload}
                        sx={{ 
                            padding: "8px 16px", 
                            textTransform: "none",
                            borderRadius: 2,
                        }}
                        variant="contained"
                        color="primary"
                        startIcon={<DownloadOutlined />}
                    >
                        Download Reports
                    </Button>
                </Box>
            </Stack>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Row1 />
                <Row2 />
                <Row3 />
            </Box>
        </Box>
    );
};

export default Dashboard;