import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlinedIcon from "@mui/icons-material/PieChartOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== "open" })(
    ({ theme, open }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        ...(open ? { ...openedMixin(theme) } : { ...closedMixin(theme) }),
        "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: open ? drawerWidth : `calc(${theme.spacing(7)} + 1px)`,
            overflow: "hidden",
            height: "100vh",
        },
    })
);

const Array1 = [
    { text: "Dashboard", icon: <HomeOutlinedIcon />, path: "/" },
    { text: "Manage Team", icon: <PeopleOutlinedIcon />, path: "/team" },
    { text: "Contacts Information", icon: <ContactsOutlinedIcon />, path: "/contacts" },
    { text: "Invoices Balances", icon: <ReceiptOutlinedIcon />, path: "/invoices" },
];

const Array2 = [
    { text: "Profile Form", icon: <PersonOutlinedIcon />, path: "/form" },
    { text: "Calendar", icon: <CalendarTodayOutlinedIcon />, path: "/calendar" },
    { text: "FAQ Page", icon: <HelpOutlinedIcon />, path: "/faq" },
];

const Array3 = [
    { text: "Bar Chart", icon: <BarChartOutlinedIcon />, path: "/bar" },
    { text: "Pie Chart", icon: <PieChartOutlinedIcon />, path: "/pie" },
    { text: "Line Chart", icon: <TimelineOutlinedIcon />, path: "/line" },
    { text: "Geography Chart", icon: <MapOutlinedIcon />, path: "/geography" },
];

export default function SideBar({ open, handleDrawerClose }) {
    const location = useLocation();
    const navigate = useNavigate();
    const theme = useTheme();

    const renderList = (items) => (
        <List disablePadding>
            {items.map((item) => {
                const isSelected = location.pathname === item.path;
                const bgColor = isSelected
                    ? theme.palette.mode === "dark"
                        ? "grey.400"
                        : "#374151"
                    : "transparent";

                return (
                    <ListItem key={item.path} disablePadding>
                        <ListItemButton
                            onClick={() => navigate(item.path)}
                            sx={{
                                minHeight: 48,
                                px: 2.5,
                                justifyContent: open ? "initial" : "center",
                                bgcolor: bgColor,
                                "&:hover": {
                                    bgcolor: theme.palette.mode === "dark" ? "grey.700" : "grey.200",
                                },
                                transition: "0.25s",
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 0,
                                    mr: open ? 3 : "auto",
                                    justifyContent: "center",
                                    color: isSelected ? "white" : "inherit",
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.text}
                                sx={{
                                    opacity: open ? 1 : 0,
                                    color: isSelected ? "white" : "inherit",
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                );
            })}
        </List>
    );

    return (
        <Drawer variant="permanent" open={open}>
            <DrawerHeader>
                <IconButton onClick={handleDrawerClose}>
                    {theme.direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                </IconButton>
            </DrawerHeader>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    overflow: "hidden",
                }}
            >
                <Box
                    sx={{
                        textAlign: "center",
                        py: 1,
                        mt: 0,
                    }}
                >
                    <Avatar
                        sx={{
                            width: open ? 70 : 44,
                            height: open ? 70 : 44,
                            my: 1,
                            border: "2px solid",
                            borderColor: theme.palette.divider,
                            transition: "0.25s",
                            bgcolor: theme.palette.primary.main,
                            fontSize: open ? "2rem" : "1.5rem",
                        }}
                    >
                        {open ? "AD" : "A"}
                    </Avatar>
                    <Typography
                        sx={{
                            fontSize: open ? 18 : 0,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            transition: "0.25s",
                            fontWeight: 600,
                        }}
                    >
                        Admin User
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: open ? 14 : 0,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            transition: "0.25s",
                            color: open ? theme.palette.text.secondary : "transparent",
                        }}
                    >
                        Administrator
                    </Typography>
                </Box>

                <Divider />

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        justifyContent: "flex-start",
                        gap: 1.5,
                        pb: 1,
                    }}
                >
                    <Box>
                        {renderList(Array1)}
                        <Divider sx={{ my: 1 }} />
                    </Box>
                    <Box>
                        {renderList(Array2)}
                        <Divider sx={{ my: 1 }} />
                    </Box>
                    <Box>{renderList(Array3)}</Box>
                </Box>
            </Box>
        </Drawer>
    );
}








