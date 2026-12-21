import "/src/style.css";
import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, NavLink } from "react-router-dom";

const navItems = [
    { label: "About", to: "/" },
    { label: "Contact", to: "/contact" },
    { label: "SNS", to: "/sns" },
    { label: "TeX PNG Exporter", to: "/magic8ball" },
];

const navHeight = { xs: 56, md: 64 };
const innerSx = {
    maxWidth: 1080,
    mx: "auto",
    px: { xs: 2.5, sm: 3 },
    width: "100%",
};

const wordmarkSx = {
    color: "#000000",
    fontSize: "1.0625rem",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    textDecoration: "none",
    "&:hover": { color: "#000000", opacity: 0.7 },
    transition: "opacity 0.2s ease",
};

const SidebarView = function sidebarview({ children }) {
    const [mobileOpen, setMobileOpen] = React.useState(false);

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Box
                component="header"
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: (theme) => theme.zIndex.appBar,
                    backgroundColor: "var(--nav-glass)",
                    backdropFilter: "saturate(180%) blur(18px)",
                    WebkitBackdropFilter: "saturate(180%) blur(18px)",
                    borderBottom: "1px solid var(--hairline)",
                }}
            >
                <Box
                    sx={{
                        ...innerSx,
                        height: navHeight,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    <Box component={Link} to="/" sx={wordmarkSx}>
                        Kohei Sendai
                    </Box>

                    <Box
                        component="nav"
                        aria-label="Primary"
                        sx={{
                            display: { xs: "none", md: "flex" },
                            alignItems: "stretch",
                            alignSelf: "stretch",
                            gap: 3.5,
                        }}
                    >
                        {navItems.map((item) => (
                            <Box
                                key={item.label}
                                component={NavLink}
                                to={item.to}
                                end={item.to === "/"}
                                sx={{
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    fontSize: "0.875rem",
                                    fontWeight: 500,
                                    letterSpacing: "-0.005em",
                                    color: "#6E6E73",
                                    textDecoration: "none",
                                    transition: "color 0.2s ease",
                                    "&::after": {
                                        content: '""',
                                        position: "absolute",
                                        left: 0,
                                        right: 0,
                                        bottom: -1,
                                        height: "1.5px",
                                        backgroundColor: "#000000",
                                        opacity: 0,
                                        transition: "opacity 0.2s ease",
                                    },
                                    "&:hover": { color: "#000000" },
                                    "&.active": { color: "#000000" },
                                    "&.active::after": { opacity: 1 },
                                }}
                            >
                                {item.label}
                            </Box>
                        ))}
                    </Box>

                    <IconButton
                        edge="end"
                        aria-label="open navigation"
                        onClick={() => setMobileOpen(true)}
                        sx={{ display: { md: "none" }, color: "#000000" }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Box>
            </Box>

            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { md: "none" },
                    "& .MuiBackdrop-root": { backgroundColor: "rgba(0, 0, 0, 0.24)" },
                    "& .MuiDrawer-paper": {
                        width: "min(320px, 86vw)",
                        backgroundColor: "#FFFFFF",
                        borderLeft: "1px solid var(--hairline)",
                        boxShadow: "none",
                    },
                }}
            >
                <Box
                    sx={{
                        height: navHeight.xs,
                        px: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "1px solid var(--hairline)",
                    }}
                >
                    <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary" }}>
                        Menu
                    </Typography>
                    <IconButton
                        edge="end"
                        aria-label="close navigation"
                        onClick={() => setMobileOpen(false)}
                        sx={{ color: "#000000" }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Box component="nav" aria-label="Primary mobile" sx={{ px: 2.5, py: 1 }}>
                    {navItems.map((item) => (
                        <Box
                            key={item.label}
                            component={NavLink}
                            to={item.to}
                            end={item.to === "/"}
                            onClick={() => setMobileOpen(false)}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                py: 2,
                                fontSize: "1.375rem",
                                fontWeight: 600,
                                letterSpacing: "-0.025em",
                                color: "#6E6E73",
                                textDecoration: "none",
                                borderBottom: "1px solid var(--hairline)",
                                "&:hover": { color: "#000000" },
                                "&.active": { color: "#000000" },
                            }}
                        >
                            {item.label}
                        </Box>
                    ))}
                </Box>
            </Drawer>

            <Box
                component="main"
                sx={{
                    ...innerSx,
                    flexGrow: 1,
                    pt: { xs: 5, md: 9 },
                    pb: { xs: 8, md: 14 },
                }}
            >
                <Box sx={{ animation: "riseIn 0.5s ease-out" }}>{children}</Box>
            </Box>

            <Box component="footer" sx={{ borderTop: "1px solid var(--hairline)" }}>
                <Box
                    sx={{
                        ...innerSx,
                        py: 3.5,
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        gap: 1,
                        fontSize: "0.8125rem",
                        color: "text.secondary",
                    }}
                >
                    <span>Kohei Sendai / 千代 航平</span>
                    <span className="tabular">Updated 2026.10.19</span>
                </Box>
            </Box>
        </Box>
    );
};

export { SidebarView };
