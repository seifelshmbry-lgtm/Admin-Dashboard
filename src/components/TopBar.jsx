import React from 'react';
import {
    IconButton,
    Stack,
    styled,
    Toolbar,
    InputBase,
} from '@mui/material';
import MuiAppBar from '@mui/material/AppBar';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { alpha } from '@mui/material/styles';
import {
    DarkModeOutlined,
    LightModeOutlined,
    NotificationAddOutlined,
} from '@mui/icons-material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: theme.spacing(2),
    flexGrow: 1,
    maxWidth: 400,
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
    },
}));

export default function TopBar({ open, onDrawerOpen, darkMode, setDarkMode }) {
    const handleToggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem('darkMode', newMode);
    };

    return (
        <AppBar position="fixed" open={open}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                {/* Menu Icon */}
                <IconButton
                    color="inherit"
                    onClick={onDrawerOpen}
                    edge="start"
                    sx={{ marginRight: 2, ...(open && { display: 'none' }) }}
                >
                    <MenuIcon />
                </IconButton>

                {/* Search */}
                <Search>
                    <SearchIconWrapper>
                        <SearchIcon />
                    </SearchIconWrapper>
                    <StyledInputBase placeholder="Search…" />
                </Search>

                {/* Right Icons */}
                <Stack direction="row" spacing={1} alignItems="center">
                    {/* Dark/Light Mode Toggle */}
                    <IconButton color="inherit" size="large" onClick={handleToggleDarkMode}>
                        {darkMode ? <DarkModeOutlined /> : <LightModeOutlined />}
                    </IconButton>

                    <IconButton color="inherit" size="large">
                        <NotificationAddOutlined />
                    </IconButton>

                    <IconButton color="inherit" size="large">
                        <SettingsOutlinedIcon />
                    </IconButton>

                    <IconButton color="inherit" size="large">
                        <PersonOutlineOutlinedIcon />
                    </IconButton>
                </Stack>
            </Toolbar>
        </AppBar>
    );
}



