import React, { useState } from "react";
import "/src/style.css";
import { Box, Typography, Button, IconButton, Snackbar } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useNavigate } from "react-router-dom";

const EmailCard = ({ title, email }) => {
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const handleCopyEmail = () => {
        const fullEmail = email.replace(' [at] ', '@');
        navigator.clipboard.writeText(fullEmail)
            .then(() => {
                setSnackbarMessage("Email copied to clipboard!");
                setOpenSnackbar(true);
            })
            .catch(err => {
                setSnackbarMessage("Failed to copy email.");
                setOpenSnackbar(true);
                console.error('Failed to copy email: ', err);
            });
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpenSnackbar(false);
    };

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    py: 2.5,
                    borderBottom: "1px solid var(--hairline)",
                }}
            >
                <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary" }}>
                        {title}
                    </Typography>
                    <Typography
                        sx={{
                            mt: 0.25,
                            fontSize: { xs: "1.0625rem", md: "1.25rem" },
                            fontWeight: 500,
                            letterSpacing: "-0.015em",
                            color: "#000000",
                            overflowWrap: "anywhere",
                        }}
                    >
                        {email.replace(' [at] ', '@')}
                    </Typography>
                </Box>
                <IconButton
                    onClick={handleCopyEmail}
                    aria-label="copy email"
                    sx={{
                        flexShrink: 0,
                        color: "#1D1D1F",
                        border: "1px solid var(--hairline)",
                        transition: "border-color 0.2s ease",
                        "&:hover": { borderColor: "var(--hairline-strong)", backgroundColor: "transparent" },
                    }}
                >
                    <ContentCopyIcon sx={{ fontSize: 18 }} />
                </IconButton>
            </Box>
            <Snackbar
                open={openSnackbar}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                message={snackbarMessage}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            />
        </>
    );
};

const ContactView = function contactview() {
  const navigate = useNavigate();

  return (
    <Box className="contact" sx={{ maxWidth: 760 }}>
      <Typography variant="h1" sx={{ fontSize: "clamp(2.25rem, 6vw, 3.75rem)" }}>
        Contact Information
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: 560, fontSize: "1.0625rem", lineHeight: 1.65, color: "text.secondary" }}>
        For any inquiries, please feel free to reach out through either of the following email addresses:
      </Typography>

      <Box sx={{ mt: { xs: 5, md: 7 }, borderTop: "1px solid var(--hairline)" }}>
        <EmailCard
          title="Personal Email"
          email="kouhei.sendai [at] gmail.com"
        />
        <EmailCard
          title="University Email"
          email="sendai-kohei [at] g.ecc.u-tokyo.ac.jp"
        />
      </Box>

      <Box sx={{ mt: { xs: 5, md: 7 } }}>
        <Button
          variant="contained"
          startIcon={<HomeIcon />}
          onClick={() => navigate("/")}
        >
          Back to Home
        </Button>
      </Box>
    </Box>
  );
}

export { ContactView };
