import React from "react";
import { Box, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";

const data = [
    { id: "japan", data: [{ x: "plane", y: 134 }, { x: "helicopter", y: 38 }, { x: "boat", y: 123 }] },
    { id: "france", data: [{ x: "plane", y: 113 }, { x: "helicopter", y: 153 }, { x: "boat", y: 234 }] },
];

export default function LineChart() {
    const theme = useTheme();

    return (
        <Box sx={{ height: "75vh", width: "100%" }}>
            <ResponsiveLine
                data={data}
                curve="catmullRom"
                margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
                yScale={{ type: "linear", stacked: true }}
                enableGridX={false}
                enableGridY={false}
                axisLeft={{ legend: "Count", legendOffset: -40, legendPosition: "middle" }}
                pointSize={10}
                pointColor={{ theme: "background" }}
                pointBorderWidth={2}
                pointBorderColor={{ from: "seriesColor" }}
                pointLabelYOffset={-12}
                useMesh
                legends={[
                    { anchor: "bottom-right", direction: "column", translateX: 100, itemWidth: 80, itemHeight: 22, symbolShape: "circle" },
                ]}
                theme={{
                    axis: {
                        domain: { line: { stroke: theme.palette.divider } },
                        ticks: { text: { fill: theme.palette.text.secondary } },
                        legend: { text: { fill: theme.palette.text.primary } },
                    },
                    grid: { line: { stroke: theme.palette.divider } },
                    legends: { text: { fill: theme.palette.text.primary } },
                    tooltip: { container: { background: theme.palette.background.paper, color: theme.palette.text.primary } },
                }}
            />
        </Box>
    );
}
