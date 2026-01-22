import React from "react";
import { Box, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";

const data = [
    { id: "rust", label: "rust", value: 257 },
    { id: "scala", label: "scala", value: 200 },
    { id: "lisp", label: "lisp", value: 526 },
    { id: "sass", label: "sass", value: 329 },
    { id: "stylus", label: "stylus", value: 240 },
];

export default function PieChart() {
    const theme = useTheme();

    return (
        <Box sx={{ height: "75vh", width: "100%" }}>
            <ResponsivePie
                data={data}
                margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                innerRadius={0.5}
                padAngle={0.6}
                cornerRadius={2}
                activeOuterRadiusOffset={8}
                arcLinkLabelsSkipAngle={10}
                arcLinkLabelsTextColor={theme.palette.text.primary}
                arcLinkLabelsThickness={2}
                arcLinkLabelsColor={{ from: "color" }}
                arcLabelsSkipAngle={10}
                arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
                legends={[{ anchor: "bottom", direction: "row", translateY: 56, itemWidth: 100, itemHeight: 18, symbolShape: "circle" }]}
                theme={{
                    tooltip: { container: { background: theme.palette.background.paper, color: theme.palette.text.primary } },
                    labels: { text: { fill: theme.palette.text.primary } },
                    legends: { text: { fill: theme.palette.text.primary } },
                }}
            />
        </Box>
    );
}

