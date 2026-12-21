import "/src/style.css";
import { Typography, Box, Button, Chip } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const hairline = "1px solid var(--hairline)";

const Section = ({ title, meta, children }) => (
  <Box
    component="section"
    sx={{
      borderTop: hairline,
      py: { xs: 6, md: 9 },
      display: "grid",
      gridTemplateColumns: { xs: "1fr", md: "220px minmax(0, 1fr)" },
      columnGap: 6,
      rowGap: 3.5,
    }}
  >
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: { xs: "1.625rem", md: "1.75rem" }, letterSpacing: "-0.025em" }}
      >
        {title}
      </Typography>
      {meta != null && (
        <Typography
          className="tabular"
          sx={{ mt: 0.75, fontSize: "0.8125rem", color: "text.secondary" }}
        >
          {meta}
        </Typography>
      )}
    </Box>
    <Box sx={{ minWidth: 0 }}>{children}</Box>
  </Box>
);

/* Editorial row: muted tabular date on the left, content on the right. */
const Row = ({ label, children, first }) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: { xs: "1fr", sm: "168px minmax(0, 1fr)" },
      columnGap: 3,
      rowGap: 0.5,
      py: 2.25,
      borderTop: first ? "none" : hairline,
      pt: first ? 0 : 2.25,
    }}
  >
    <Typography
      className="tabular"
      sx={{ fontSize: "0.875rem", color: "text.secondary", lineHeight: 1.9, whiteSpace: "nowrap" }}
    >
      {label}
    </Typography>
    <Typography sx={{ fontSize: "1rem", lineHeight: 1.65, color: "text.primary" }}>
      {children}
    </Typography>
  </Box>
);

const experiences = [
  {
    date: "2026.05 ~ now",
    body: <>Research Intern at OMRON SINIC X Corporation (OSX) <a href="https://www.omron.com/sinicx/internship/">Internship</a></>,
  },
  {
    date: "2026.04 ~ now",
    body: <>Independent Contractor at Enactic, Inc. <a href="https://enactic.ai/">Home Page</a></>,
  },
  {
    date: "2025.10 ~ 2026.03",
    body: <>Research Intern at AI Robot Association (AIRoA) <a href="https://www.airoa.org/ja">HP</a></>,
  },
  {
    date: "2025.05 ~ 2025.09",
    body: <>Google Summer of Code : Debian Project "Package LLM Inference Libraries" <a href="https://salsa.debian.org/k1000dai/gsoc-status">GSoC Status</a></>,
  },
  { date: "2024.10 ~ 2025.05", body: <>Internship at Matsuo Iwasawa lab</> },
  { date: "2024.08 ~ 2025.06", body: <>Exchange student at KTH in Sweden</> },
  {
    date: "2024.10 ~ 2024.12",
    body: <>SNNC : Student Nobel Night Cap Volunteer, 2024, Food and Beverage, Room and Process Manager{' '}<a href="https://snnc.se/">Home Page</a></>,
  },
  {
    date: "2022.10 ~ 2024.07",
    body: <>AI Engineer at morpho AI solutions : <a href="https://www.morphoai.com/">Home Page</a></>,
  },
  {
    date: "2022.04 ~ 2026.03",
    body: <>RoboTech : circuit design team <a href="https://www.youtube.com/watch?v=p26yrFr8vX8">RC 2024</a></>,
  },
  {
    date: "2023.06 ~ 2023.10",
    body: <><a href="https://www.u-tokyo.ac.jp/content/400237694.pdf">UGIP ～Global Business Experience by DAIKIN～</a></>,
  },
  {
    date: "2022.10",
    body: (
      <>
        <a href="https://nu.edu.kz/news/meta-silk-road-aua-youth-forum-kicked-off-at-nu">AUA Youth Forum 2022</a>
        {' '}:noteの記事は<a href="https://note.com/duckduck1836/n/n399441713f33">こちら</a>,{' '}
        留学体験記は<a href="https://www.u-tokyo.ac.jp/content/400210529.pdf">こちら(page.17)</a>
      </>
    ),
  },
  {
    date: "2020.09",
    body: <><a href="https://camp-fire.jp/projects/325017/view">Cloud Funding at Compfire</a></>,
  },
];

const papers = [
  {
    title: "MINERVA: How Small Can a Manipulation Policy Be and Still Solve LIBERO?",
    url: "https://arxiv.org/abs/2609.03715",
    id: "arXiv:2609.03715",
  },
  {
    title: "Leave No Observation Behind: Real-time Correction for VLA Action Chunks",
    url: "https://arxiv.org/abs/2509.23224",
    id: "arXiv:2509.23224",
  },
];

const MainView = function mainview() {
  const skills = [
    "Python", "C++", "Java", "JavaScript", "HTML/CSS", "React", "OCaml", "OpenMP/CUDA", "dora-rs",
    "実用英語技能検定1級", "TOEFL 103 (2025.06)","Swedish A2"
  ];

  const countries = {
    asia: [
      ["🇨🇳", "China"], ["🇭🇰", "Hong Kong"], ["🇮🇳", "India"],
      ["🇯🇵", "Japan"], ["🇰🇿", "Kazakhstan"], ["🇰🇷", "Korea"],
      ["🇲🇴", "Macau"], ["🇲🇾", "Malaysia"], ["🇵🇭", "Philippines"],
      ["🇸🇬", "Singapore"], ["🇹🇼", "Taiwan"], ["🇹🇭", "Thailand"],["🇹🇷","Turkey"],
      ["🇻🇳", "Vietnam"]
    ],
    europe: [
      ["🇦🇹", "Austria"], ["🇧🇪", "Belgium"], ["🇨🇿", "Czech"],
      ["🇩🇰", "Denmark"], ["🇫🇮", "Finland"], ["🇫🇷", "France"],
      ["🇩🇪", "Germany"], ["🇬🇷", "Greece"], ["🇭🇺", "Hungary"],
      ["🇮🇸", "Iceland"], ["🇮🇪", "Ireland"], ["🇮🇹", "Italy"],
      ["🇳🇱", "Netherlands"], ["🇳🇴", "Norway"], ["🇵🇱", "Poland"],
      ["🇵🇹", "Portugal"], ["🇸🇰", "Slovakia"], ["🇪🇸", "Spain"],
      ["🇸🇪", "Sweden"], ["🇨🇭", "Switzerland"], ["🇬🇧", "UK"],
      ["🇻🇦", "Vatican"], ["/transnistria-flag.png", "Transnistria"],
      ["🇲🇩", "Moldova"], ["🇷🇴", "Romania"], ["🇪🇪", "Estonia"], ["🇷🇸", "Serbia"],
      ["🇱🇹","Lithuania"],["🇱🇻","Latvia"],["🇧🇬","Burugaria"],["🇨🇾","Cyprus"]
    ],
    northAmerica: [
      ["🇨🇦", "Canada"], ["🇺🇸", "USA"]
    ],
    africa: [
      ["🇲🇦", "Morocco"]
    ]
  };

  const CountryFlag = ({ flag, country }) => (
    <Box
      sx={{
        backgroundColor: "var(--surface-color)",
        border: "1px solid transparent",
        borderRadius: "12px",
        px: 0.5,
        py: 1.25,
        textAlign: "center",
        transition: "border-color 0.2s ease",
        "&:hover": { borderColor: "var(--hairline-strong)" },
      }}
    >
      {flag.startsWith('/') ? (
        <Box
          component="img"
          src={flag}
          alt={`${country} flag`}
          sx={{
            height: "1.5rem",
            width: "auto",
            display: "block",
            margin: "0.375rem auto",
            objectFit: "contain",
          }}
        />
      ) : (
        <Box sx={{ fontSize: "1.5rem", lineHeight: "2.25rem" }}>{flag}</Box>
      )}
      <Typography
        sx={{
          display: "block",
          mt: 0.25,
          fontSize: "0.6875rem",
          lineHeight: 1.3,
          color: "text.secondary",
          overflowWrap: "anywhere",
        }}
      >
        {country}
      </Typography>
    </Box>
  );

  const RegionSection = ({ title, countries }) => (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          pb: 1.25,
          mb: 1.75,
          borderBottom: hairline,
        }}
      >
        <Typography sx={{ fontSize: "1rem", fontWeight: 600, color: "#000000", letterSpacing: "-0.015em" }}>
          {title}
        </Typography>
        <Typography className="tabular" sx={{ fontSize: "0.8125rem", color: "text.secondary" }}>
          {countries.length}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))",
          gap: 1,
        }}
      >
        {countries.map(([flag, country]) => (
          <CountryFlag key={country} flag={flag} country={country} />
        ))}
      </Box>
    </Box>
  );

  const totalCountries = Object.values(countries).reduce(
    (total, region) => total + region.length, 0
  );

  const maintainedPackages = [
    { name: "accelerate", tracker: "https://tracker.debian.org/pkg/accelerate" },
    { name: "blake3-py", tracker: "https://tracker.debian.org/pkg/blake3-py" },
    { name: "huggingface-hub", tracker: "https://tracker.debian.org/pkg/huggingface-hub" },
    { name: "interegular", tracker: "https://tracker.debian.org/pkg/interegular" },
    { name: "partial-json-parser", tracker: "https://tracker.debian.org/pkg/partial-json-parser" },
    { name: "prometheus-fastapi-instrumentator", tracker: "https://tracker.debian.org/pkg/prometheus-fastapi-instrumentator" },
    { name: "rust-esaxx-rs", tracker: "https://tracker.debian.org/pkg/rust-esaxx-rs" },
    { name: "rust-macro-rules-attribute", tracker: "https://tracker.debian.org/pkg/rust-macro-rules-attribute" },
    { name: "rust-macro-rules-attribute-proc-macro", tracker: "https://tracker.debian.org/pkg/rust-macro-rules-attribute-proc-macro" },
    { name: "rust-monostate", tracker: "https://tracker.debian.org/pkg/rust-monostate" },
    { name: "rust-monostate-impl", tracker: "https://tracker.debian.org/pkg/rust-monostate-impl" },
    { name: "rust-ndarray", tracker: "https://tracker.debian.org/pkg/rust-ndarray" },
    { name: "rust-numpy", tracker: "https://tracker.debian.org/pkg/rust-numpy" },
    { name: "rust-rayon-cond", tracker: "https://tracker.debian.org/pkg/rust-rayon-cond" },
    { name: "rust-spm-precompiled", tracker: "https://tracker.debian.org/pkg/rust-spm-precompiled" },
    { name: "rust-unicode-normalization-alignments", tracker: "https://tracker.debian.org/pkg/rust-unicode-normalization-alignments" },
    { name: "tokenizers", tracker: "https://tracker.debian.org/pkg/tokenizers" },
  ];

  const projects = [
    {
      title: "VLA Leaderboard",
      website: "https://vlaleaderboard.com/",
      repository: "https://github.com/k1000dai/vlaleaderboard",
    },
    {
      title: "AlohaScorpion",
      repository: "https://github.com/k1000dai/AlohaScorpion",
    },
    {
      title: "Rerobot",
      repository: "https://github.com/k1000dai/Rerobot",
    },
  ];

  return (
    <Box className="main">
      {/* Hero */}
      <Box
        component="section"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) auto" },
          alignItems: "center",
          gap: { xs: 4, md: 8 },
          pt: { xs: 2, md: 5 },
          pb: { xs: 7, md: 12 },
        }}
      >
        <Box sx={{ order: { xs: 2, md: 1 } }}>
          <Typography
            variant="h1"
            sx={{ fontSize: "clamp(2.75rem, 8vw, 5.25rem)", letterSpacing: "-0.035em" }}
          >
            Kohei Sendai
          </Typography>
          <Typography
            lang="ja"
            sx={{
              mt: { xs: 1.5, md: 2 },
              fontSize: { xs: "1.125rem", md: "1.375rem" },
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "text.secondary",
            }}
          >
            千代 航平
          </Typography>
          <Typography
            sx={{
              mt: { xs: 3, md: 4 },
              maxWidth: 560,
              fontSize: { xs: "1rem", md: "1.0625rem" },
              lineHeight: 1.65,
              color: "text.primary",
            }}
          >
            M1, University of Tokyo · Matsuo Iwasawa Lab · Robotics &amp; Physical AI · Debian Maintainer
          </Typography>
          <Box sx={{ mt: { xs: 3.5, md: 4.5 }, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            <Button variant="contained" component={RouterLink} to="/contact">
              Contact
            </Button>
            <Button variant="outlined" component={RouterLink} to="/sns">
              SNS
            </Button>
          </Box>
        </Box>
        <Box
          component="img"
          src="face.jpeg"
          alt="Portrait of Kohei Sendai"
          sx={{
            order: { xs: 1, md: 2 },
            width: { xs: 128, md: 260 },
            height: { xs: 128, md: 260 },
            objectFit: "cover",
            borderRadius: { xs: "28px", md: "44px" },
            border: hairline,
            backgroundColor: "var(--surface-color)",
            display: "block",
          }}
        />
      </Box>

      <Section title="About">
        <Typography sx={{ fontSize: { xs: "1.0625rem", md: "1.1875rem" }, lineHeight: 1.6, color: "#000000", letterSpacing: "-0.012em" }}>
          Graduate student, M1, University of Tokyo. Graduate School of Engineering, Department of Technology Management for Innovation.
        </Typography>
        <Typography sx={{ mt: 2.5, fontSize: "1rem", lineHeight: 1.75, color: "text.primary", maxWidth: 720 }}>
          Matsuo Iwasawa Labratory, Research on Robotics, Physical AI, and other related fields. I am also a Debian Maintainer and an open-source enthusiast. I have experience in various internships and projects, and I am passionate about learning new technologies and contributing to the community.
        </Typography>
      </Section>

      <Section title="Experience">
        {experiences.map((item, index) => (
          <Row key={`${item.date}-${index}`} label={item.date} first={index === 0}>
            {item.body}
          </Row>
        ))}
      </Section>

      <Section title="Skills">
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              sx={{
                height: 34,
                px: 0.5,
                fontSize: "0.875rem",
                color: "#1D1D1F",
                backgroundColor: "var(--surface-color)",
              }}
            />
          ))}
        </Box>
      </Section>

      <Section title="Papers">
        {papers.map((paper, index) => (
          <Box
            key={paper.id}
            sx={{ pt: index === 0 ? 0 : 2.5, pb: 2.5, borderTop: index === 0 ? "none" : hairline }}
          >
            <Typography
              component="h3"
              sx={{ fontSize: { xs: "1.0625rem", md: "1.1875rem" }, fontWeight: 600, lineHeight: 1.4, letterSpacing: "-0.018em" }}
            >
              <Box
                component="a"
                href={paper.url}
                sx={{
                  color: "#000000",
                  fontWeight: "inherit",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline", textDecorationThickness: "1px" },
                }}
              >
                {paper.title}
              </Box>
            </Typography>
            <Typography className="tabular" sx={{ mt: 0.75, fontSize: "0.875rem" }}>
              <Box
                component="a"
                href={paper.url}
                sx={{ color: "text.secondary", fontWeight: 400, "&:hover": { color: "#000000" } }}
              >
                {paper.id}
              </Box>
            </Typography>
          </Box>
        ))}
      </Section>

      <Section title="Lectures">
        <Row label="2026.10.08" first>
          "Open Source in Robotics" : Lecture 6 of Physical AI 応用編1 基礎理論と実践, Matsuo Iwasawa Lab{' '}
          <a href="https://weblab.t.u-tokyo.ac.jp/lecture/course-list/physical-ai/advanced1/">Course Page</a>
        </Row>
      </Section>

      <Section title="Projects">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
            gap: 1.5,
          }}
        >
          {projects.map((project) => (
            <Box
              key={project.title}
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: 168,
                p: 2.75,
                borderRadius: "20px",
                backgroundColor: "var(--surface-color)",
                border: "1px solid transparent",
                transition: "border-color 0.2s ease",
                "&:hover": { borderColor: "var(--hairline-strong)" },
              }}
            >
              <Typography
                component="h3"
                sx={{ fontSize: "1.1875rem", fontWeight: 600, color: "#000000", letterSpacing: "-0.02em" }}
              >
                {project.title}
              </Typography>
              <Box sx={{ mt: "auto", pt: 3, display: "flex", flexDirection: "column", gap: 0.5, fontSize: "0.9375rem" }}>
                {project.website && (
                  <span><a href={project.website}>Website</a></span>
                )}
                <span><a href={project.repository}>GitHub Repository</a></span>
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section title="Debian Maintainer" meta={`${maintainedPackages.length} packages`}>
        <Typography sx={{ fontSize: "1rem", lineHeight: 1.75, maxWidth: 720 }}>
          I am a Debian Maintainer. The list below mirrors the main (17) packages shown on my Debian QA profile.
        </Typography>
        <Typography sx={{ mt: 3.5, mb: 0.5, fontSize: "0.8125rem", color: "text.secondary" }}>
          Main packages:
        </Typography>
        <Box
          component="ul"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
            columnGap: 4,
          }}
        >
          {maintainedPackages.map((pkg) => (
            <Box
              component="li"
              key={pkg.name}
              sx={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 2,
                py: 1.25,
                borderBottom: hairline,
                fontSize: "0.9375rem",
              }}
            >
              <Box
                component="a"
                href={pkg.tracker}
                sx={{ color: "#1D1D1F", textDecoration: "none", overflowWrap: "anywhere", "&:hover": { textDecoration: "underline", textDecorationThickness: "1px" } }}
              >
                {pkg.name}
              </Box>
              <Box
                component="a"
                href={pkg.tracker}
                sx={{ flexShrink: 0, fontSize: "0.8125rem", fontWeight: 400, color: "text.secondary", "&:hover": { color: "#000000" } }}
              >
                tracker
              </Box>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 3.5, fontSize: "1rem", lineHeight: 1.75 }}>
          You can find all my packages and contributions on my <a href="https://qa.debian.org/developer.php?login=kouhei.sendai%40gmail.com">Debian Developer page</a>.
        </Typography>
      </Section>

      <Section title="Travel" meta={`${totalCountries} countries/regions`}>
        <Typography sx={{ fontSize: { xs: "1.0625rem", md: "1.1875rem" }, color: "#000000", letterSpacing: "-0.012em", mb: 4.5 }}>
          I have been to <span className="tabular">{totalCountries}</span> countries/regions:
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <RegionSection title="Asia" countries={countries.asia} />
          <RegionSection title="Europe" countries={countries.europe} />
          <RegionSection title="North America" countries={countries.northAmerica} />
          <RegionSection title="Africa" countries={countries.africa} />
        </Box>
      </Section>
    </Box>
  );
}

export { MainView };
