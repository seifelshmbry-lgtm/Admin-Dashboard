import React from 'react';
import { Typography, Box, useTheme } from '@mui/material';

const Header = ({ title, subTitle, isDashboard = false }) => {
    const theme = useTheme();
    
    return (
        <Box mb={isDashboard ? 2 : 4}>
            <Typography
                variant={isDashboard ? "h5" : "h4"}
                sx={{
                    color: theme.palette.text.primary,
                    fontWeight: 700,
                    mb: 0.5,
                    letterSpacing: "0.5px",
                }}
            >
                {title}
            </Typography>
            <Typography
                variant="body2"
                sx={{
                    color: theme.palette.text.secondary,
                    fontSize: "0.95rem",
                }}
            >
                {subTitle}
            </Typography>
        </Box>
    );
};

export default Header;
