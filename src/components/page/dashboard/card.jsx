import React from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import { ResponsiveLine } from "@nivo/line";

const Card = ({ icon, title, subTitle, increase, pieData = [], pieScheme, lineData = [] }) => {
    const theme = useTheme();

    return (
        <Paper
            sx={{
                flexGrow: 1,
                minWidth: "333px",
                minHeight: "300px",
                p: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <Stack gap={1} alignItems="center">
                {icon}
                <Typography variant="body2" sx={{ fontSize: "13px" }}>
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: "13px" }}>
                    {subTitle}
                </Typography>
            </Stack>

            {pieData.length > 0 && (
                <Box height="150px" width="150px" mt={1} mb={2}>
                    <ResponsivePie
                        data={pieData}
                        margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
                        innerRadius={0.7}
                        colors={{ scheme: pieScheme }}
                        enableArcLabels={false}
                        enableArcLinkLabels={false}
                        padAngle={0.7}
                        cornerRadius={3}
                        activeOuterRadiusOffset={8}
                        borderWidth={1}
                        borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
                        theme={{
                            textColor: theme.palette.text.primary,
                            fontSize: 11,
                            tooltip: {
                                container: {
                                    background: theme.palette.background.default,
                                    color: theme.palette.text.primary,
                                    fontSize: 12,
                                },
                            },
                        }}
                    />
                </Box>
            )}

            {lineData.length > 0 && (
                <Box height="120px" width="100%" mb={1}>
                    <ResponsiveLine
                        data={lineData}
                        margin={{ top: 10, right: 20, bottom: 30, left: 40 }}
                        xScale={{ type: "point" }}
                        yScale={{ type: "linear", min: 0, max: "auto", stacked: false, reverse: false }}
                        axisTop={null}
                        axisRight={null}
                        axisBottom={{
                            orient: "bottom",
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 0,
                            legend: "",
                            legendOffset: 36,
                            legendPosition: "middle",
                        }}
                        axisLeft={{
                            orient: "left",
                            tickSize: 5,
                            tickPadding: 5,
                            tickRotation: 0,
                            legend: "",
                            legendOffset: -40,
                            legendPosition: "middle",
                        }}
                        colors={{ scheme: "category10" }}
                        pointSize={6}
                        pointColor={{ theme: "background" }}
                        pointBorderWidth={2}
                        pointBorderColor={{ from: "serieColor" }}
                        pointLabelYOffset={-12}
                        useMesh={true}
                        enableGridX={false}
                        enableGridY={true}
                        theme={{
                            textColor: theme.palette.text.primary,
                            fontSize: 11,
                            tooltip: {
                                container: {
                                    background: theme.palette.background.default,
                                    color: theme.palette.text.primary,
                                    fontSize: 12,
                                },
                            },
                        }}
                    />
                </Box>
            )}

            <Typography variant="body2">{increase}</Typography>
        </Paper>
    );
};

export default Card;

