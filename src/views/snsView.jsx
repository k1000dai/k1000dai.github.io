import "/src/style.css";
import { Box, Typography, Button } from '@mui/material';
import { GitHub, Instagram, Twitter, LinkedIn, Home as HomeIcon } from "@mui/icons-material";
import CreateIcon from '@mui/icons-material/Create';
import { useNavigate } from "react-router-dom";

const SocialCard = ({ icon, platform, username, link }) => {
  const open = () => window.open(link, '_blank');

  return (
    <Box
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          open();
        }
      }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 2.5,
        borderRadius: '20px',
        border: '1px solid var(--hairline)',
        backgroundColor: '#FFFFFF',
        cursor: 'pointer',
        transition: 'border-color 0.2s ease, transform 0.2s ease',
        '&:hover': {
          borderColor: 'var(--hairline-strong)',
          transform: 'translateY(-1px)',
        },
      }}
    >
      <Box sx={{
        flexShrink: 0,
        width: 52,
        height: 52,
        backgroundColor: 'var(--surface-color)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography component="div" sx={{ fontSize: '1.0625rem', fontWeight: 600, color: '#000000', letterSpacing: '-0.015em' }}>
          {platform}
        </Typography>
        <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', overflowWrap: 'anywhere' }}>
          {username}
        </Typography>
      </Box>
    </Box>
  );
};

const SnsView = function snsview() {
  const navigate = useNavigate();
  const socialLinks = [
    {
      platform: "GitHub",
      username: "k1000dai",
      link: "https://github.com/k1000dai",
      icon: <GitHub sx={{ fontSize: 24, color: '#1D1D1F' }} />
    },
    {
      platform: "Instagram",
      username: "k.1000dai",
      link: "https://www.instagram.com/k.1000dai/",
      icon: <Instagram sx={{ fontSize: 24, color: '#1D1D1F' }} />
    },
    {
      platform: "Twitter",
      username: "Kohei Sendai",
      link: "https://x.com/PgChiyo",
      icon: <Twitter sx={{ fontSize: 24, color: '#1D1D1F' }} />
    },
    {
      platform: "LinkedIn",
      username: "Kohei Sendai",
      link: "https://www.linkedin.com/in/kohei-sendai-890505312/",
      icon: <LinkedIn sx={{ fontSize: 24, color: '#1D1D1F' }} />
    },
    {
      platform: "Note",
      username: "duckduck1836",
      link: "https://note.com/duckduck1836",
      icon: <CreateIcon sx={{ fontSize: 24, color: '#1D1D1F' }} />
    }
  ];

  return (
    <Box className="sns">
      <Typography variant="h1" sx={{ fontSize: "clamp(2.25rem, 6vw, 3.75rem)" }}>
        Social Media & Links
      </Typography>

      <Box
        sx={{
          mt: { xs: 5, md: 7 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 1.5,
        }}
      >
        {socialLinks.map((social) => (
          <SocialCard key={social.platform} {...social} />
        ))}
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

export { SnsView };
