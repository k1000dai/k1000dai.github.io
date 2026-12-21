import { MainView } from "./views/mainView";
import { SidebarView } from "./views/sidebarView";
import { ContactView } from "./views/contactView";
import { SnsView } from "./views/snsView";
import { createHashRouter, RouterProvider, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Box, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const Magic8BallView = lazy(async () => {
    const module = await import("./views/magic8BallView");
    return { default: module.Magic8BallView };
});

const fontFamily = '"Inter", "Noto Sans JP", system-ui, -apple-system, sans-serif';
const hairline = "rgba(0, 0, 0, 0.10)";
const hairlineStrong = "rgba(0, 0, 0, 0.24)";
const display = { fontFamily, fontWeight: 600, letterSpacing: "-0.028em", color: "#000000" };

const theme = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#000000", contrastText: "#FFFFFF" },
        secondary: { main: "#6E6E73", contrastText: "#FFFFFF" },
        background: { default: "#FFFFFF", paper: "#FFFFFF" },
        text: { primary: "#1D1D1F", secondary: "#6E6E73" },
        divider: hairline,
    },
    typography: {
        fontFamily,
        h1: { ...display, letterSpacing: "-0.03em", lineHeight: 1.05 },
        h2: { ...display, lineHeight: 1.1 },
        h3: { ...display, lineHeight: 1.15 },
        h4: { ...display, letterSpacing: "-0.025em", lineHeight: 1.2 },
        h5: { fontWeight: 600, letterSpacing: "-0.02em" },
        h6: { fontWeight: 600, letterSpacing: "-0.015em" },
        button: { fontWeight: 500, letterSpacing: "-0.005em" },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiPaper: {
            defaultProps: { elevation: 0 },
            styleOverrides: { root: { backgroundImage: "none" } },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    border: `1px solid ${hairline}`,
                    borderRadius: 20,
                    boxShadow: "none",
                },
            },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderRadius: 999,
                    paddingInline: 22,
                    paddingBlock: 9,
                    fontSize: "0.9375rem",
                    transition: "background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease",
                },
                contained: {
                    backgroundColor: "#000000",
                    color: "#FFFFFF",
                    "&:hover": { backgroundColor: "#1D1D1F" },
                },
                outlined: {
                    borderColor: hairlineStrong,
                    color: "#1D1D1F",
                    "&:hover": { borderColor: "#000000", backgroundColor: "transparent" },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { borderRadius: 999, fontWeight: 500 },
                outlined: { borderColor: "rgba(0, 0, 0, 0.12)" },
            },
        },
        MuiToggleButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderColor: hairline,
                    color: "#6E6E73",
                    paddingInline: 16,
                    "&.Mui-selected": { backgroundColor: "#000000", color: "#FFFFFF" },
                    "&.Mui-selected:hover": { backgroundColor: "#1D1D1F" },
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                notchedOutline: { borderColor: "rgba(0, 0, 0, 0.16)" },
            },
        },
        MuiSnackbarContent: {
            styleOverrides: {
                root: { backgroundColor: "#1D1D1F", color: "#FFFFFF", borderRadius: 12 },
            },
        },
    },
});

const AppLayout = function appLayout() {
    return (
        <SidebarView>
            <Outlet />
        </SidebarView>
    );
};

function makeRouter() {
    return createHashRouter([
        {
            path: "/",
            element: <AppLayout />,
            children: [
                { index: true, element: <MainView /> },
                { path: "contact", element: <ContactView /> },
                { path: "sns", element: <SnsView /> },
                {
                    path: "magic8ball",
                    element: (
                        <Suspense
                            fallback={(
                                <Box sx={{ py: 6 }}>
                                    <Typography variant="body1" color="text.secondary">
                                        Loading exporter...
                                    </Typography>
                                </Box>
                            )}
                        >
                            <Magic8BallView />
                        </Suspense>
                    ),
                },
            ],
        },
    ]);
}

const ReactRoot = function reactroot() {
    const router = makeRouter();
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box
                sx={{
                    minHeight: "100vh",
                    backgroundColor: "var(--background-color)",
                    animation: "fadeIn 0.5s ease-out",
                }}
            >
                <RouterProvider router={router} />
            </Box>
        </ThemeProvider>
    );
};

export { ReactRoot };
