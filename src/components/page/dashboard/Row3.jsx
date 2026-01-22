import React from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import PieChart from "../pieChart/PieChart";
import Bar from "../barchart/bar";
import Geography from "../geography/geography";
import LineChart from "../lineChart/LineChart";

const Row3 = () => {
    const theme = useTheme();
    
    const chartTitles = [
        "Sales Distribution",
        "Revenue Overview",
        "Geographic Data",
        "Trend Analysis"
    ];
    
    return (
        <Stack
            direction={{ xs: "column", lg: "row" }}
            gap={2}
            mt={1}
            flexWrap="wrap"
        >
            <Paper
                elevation={2}
                sx={{
                    flex: { xs: "1 1 100%", lg: "1 1 48%" },
                    minWidth: { xs: "100%", lg: "48%" },
                    p: 2,
                    height: "350px",
                    overflow: "hidden",
                    position: "relative",
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {chartTitles[0]}
                </Typography>
                <Box sx={{ height: "calc(100% - 50px)", width: "100%" }}>
                    <PieChart />
                </Box>
            </Paper>

            <Paper
                elevation={2}
                sx={{
                    flex: { xs: "1 1 100%", lg: "1 1 48%" },
                    minWidth: { xs: "100%", lg: "48%" },
                    p: 2,
                    height: "350px",
                    overflow: "hidden",
                    position: "relative",
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {chartTitles[1]}
                </Typography>
                <Box sx={{ height: "calc(100% - 50px)", width: "100%" }}>
                    <Bar isDashbord={true} />
                </Box>
            </Paper>

            <Paper
                elevation={2}
                sx={{
                    flex: { xs: "1 1 100%", lg: "1 1 48%" },
                    minWidth: { xs: "100%", lg: "48%" },
                    p: 2,
                    height: "350px",
                    overflow: "hidden",
                    position: "relative",
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {chartTitles[2]}
                </Typography>
                <Box sx={{ height: "calc(100% - 50px)", width: "100%" }}>
                    <Geography />
                </Box>
            </Paper>

            <Paper
                elevation={2}
                sx={{
                    flex: { xs: "1 1 100%", lg: "1 1 48%" },
                    minWidth: { xs: "100%", lg: "48%" },
                    p: 2,
                    height: "350px",
                    overflow: "hidden",
                    position: "relative",
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {chartTitles[3]}
                </Typography>
                <Box sx={{ height: "calc(100% - 50px)", width: "100%" }}>
                    <LineChart />
                </Box>
            </Paper>
        </Stack>
    );
};

export default Row3;
