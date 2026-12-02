import { useState } from "react";
import {
  Box,
  Button,
  ButtonBase,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Collapse,
  Grid,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import CodeIcon from "@mui/icons-material/Code";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import RouteIcon from "@mui/icons-material/Route";
import StorageIcon from "@mui/icons-material/Storage";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useNavigate } from "react-router-dom";
import IndividualQuizCard from "../JavaGuide/IndividualQuizCard";
import { topicGuides } from "./topicGuides";
import { reactWeeks } from "./weeks";
import GuidedLessonFlow, {
  guidedLessonStageCount,
} from "../../components/GuidedLessonFlow";

type PlanLength = 4 | 12 | 24;

type Phase = {
  id: number;
  title: string;
  summary: string;
  color: string;
  plan: Record<PlanLength, string>;
  objectives: string[];
  topics: string[];
  projects: string[];
  milestone: string;
};

const phases: Phase[] = [
  {
    id: 1,
    title: "Frontend Foundations",
    summary: "Learn HTML, CSS, responsive design, and JavaScript before React.",
    color: "#f59e0b",
    plan: { 4: "Week 1", 12: "Weeks 1-4", 24: "Weeks 1-6" },
    objectives: [
      "Structure accessible pages with semantic HTML",
      "Style layouts with CSS, Flexbox, Grid, and responsive rules",
      "Use modern JavaScript syntax and data transformations",
      "Understand functions, asynchronous code, and project tooling",
    ],
    topics: [
      "Semantic HTML, headings, links, images, forms, and accessibility",
      "CSS selectors, cascade, box model, typography, and spacing",
      "Flexbox, CSS Grid, mobile-first media queries, and responsive design",
      "Modern JavaScript syntax, destructuring, and array methods",
      "Functions, closures, Promises, async/await, and Fetch API",
      "ES modules, npm, Vite, and a frontend foundations project",
    ],
    projects: ["Accessible responsive profile page", "Interactive task list"],
    milestone:
      "Build a responsive, accessible page and add useful JavaScript interactions.",
  },
  {
    id: 2,
    title: "React Fundamentals",
    summary: "Think in components and build interactive user interfaces.",
    color: "#06b6d4",
    plan: { 4: "Week 2", 12: "Weeks 5-7", 24: "Weeks 7-12" },
    objectives: [
      "Understand component-based architecture and JSX",
      "Master props, composition, and data flow",
      "Manage local state with hooks",
      "Build controlled forms and accessible interfaces",
    ],
    topics: [
      "Functional components, JSX, expressions, and fragments",
      "Props, prop types, composition, and lifting state up",
      "useState, useEffect, useRef, and the Rules of Hooks",
      "Event handling, controlled inputs, and form validation",
      "CSS Modules, styled components, and conditional styling",
      "Component structure, accessibility, and responsive design",
    ],
    projects: ["Task manager app", "Weather dashboard"],
    milestone:
      "Build both projects with reusable components and proper state flow.",
  },
  {
    id: 3,
    title: "Advanced React Patterns",
    summary: "Build production architecture with routing and shared state.",
    color: "#6366f1",
    plan: { 4: "Week 3", 12: "Weeks 8-10", 24: "Weeks 13-18" },
    objectives: [
      "Use advanced hooks for complex scenarios",
      "Implement global state with Context and reducers",
      "Build multi-page apps with React Router",
      "Apply reusable component and data-fetching patterns",
    ],
    topics: [
      "useContext, useReducer, useCallback, useMemo, and useId",
      "Custom hooks, Context API, Redux Toolkit, and Zustand",
      "Route configuration, dynamic routes, nested routes, and guards",
      "Compound components, render props, and controlled components",
      "TanStack Query, caching, Suspense, and optimistic updates",
      "Pagination, infinite scrolling, and complex async flows",
    ],
    projects: ["E-commerce store", "Real-time chat application"],
    milestone:
      "Complete an e-commerce store with auth, cart persistence, and checkout.",
  },
  {
    id: 4,
    title: "Deployment and DevOps",
    summary: "Take React applications from local development to production.",
    color: "#10b981",
    plan: { 4: "Week 4", 12: "Weeks 11-12", 24: "Weeks 19-24" },
    objectives: [
      "Deploy applications to Vercel and Netlify",
      "Configure environment variables and preview deployments",
      "Add testing, accessibility, and performance checks",
      "Understand when a React app needs Next.js",
    ],
    topics: [
      "Vercel, Netlify, build commands, and environment variables",
      "GitHub Actions, CI/CD, and preview deployments",
      "React Testing Library and meaningful test coverage",
      "Performance budgets, code splitting, and Lighthouse",
      "Next.js pages, App Router, Server Components, SSR, and SSG",
      "SEO, MDX, accessibility, and production monitoring",
    ],
    projects: ["Portfolio website", "Full-stack dashboard"],
    milestone:
      "Deploy a portfolio with 80%+ test coverage and a Lighthouse score above 90.",
  },
];

const skills = [
  {
    icon: <CodeIcon />,
    label: "HTML, CSS, JavaScript, and React fundamentals",
  },
  {
    icon: <RouteIcon />,
    label: "Routing, reusable components, and app architecture",
  },
  {
    icon: <StorageIcon />,
    label: "State management and data-fetching patterns",
  },
  {
    icon: <CloudUploadIcon />,
    label: "Testing, deployment, performance, and accessibility",
  },
];

const planOptions: { value: PlanLength; label: string }[] = [
  { value: 4, label: "4 weeks" },
  { value: 12, label: "12 weeks" },
  { value: 24, label: "24 weeks" },
];

const ReactDeveloperRoadmap = () => {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<PlanLength>(24);
  const [completedPhases, setCompletedPhases] = useState<Set<number>>(
    new Set(),
  );
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<{
    phaseIndex: number;
    topicIndex: number;
  } | null>(null);
  const [guidedFlowPosition, setGuidedFlowPosition] = useState<number | null>(
    null,
  );
  const allTopics = phases.flatMap((phase, phaseIndex) =>
    phase.topics.map((topic, topicIndex) => ({
      phaseIndex,
      topicIndex,
      topic,
    })),
  );
  const selectedTopicPosition = selectedTopic
    ? allTopics.findIndex(
        (topic) =>
          topic.phaseIndex === selectedTopic.phaseIndex &&
          topic.topicIndex === selectedTopic.topicIndex,
      )
    : -1;
  const selectedTopicTitle =
    selectedTopic &&
    phases[selectedTopic.phaseIndex]?.topics[selectedTopic.topicIndex];
  const selectedWeekGuide =
    selectedWeek === null ? undefined : topicGuides[selectedWeek];
  const guidedFlowTopicPosition =
    guidedFlowPosition === null
      ? null
      : Math.floor(guidedFlowPosition / guidedLessonStageCount);
  const guidedFlowTopic =
    guidedFlowTopicPosition === null
      ? undefined
      : allTopics[guidedFlowTopicPosition];
  const guidedFlowWeek = guidedFlowTopic
    ? guidedFlowTopic.phaseIndex * 6 + guidedFlowTopic.topicIndex + 1
    : null;
  const guidedFlowGuide =
    guidedFlowWeek === null ? undefined : topicGuides[guidedFlowWeek];

  const startGuidedFlow = (phaseIndex: number) => {
    const position = allTopics.findIndex(
      (topic) => topic.phaseIndex === phaseIndex,
    );
    if (position >= 0) {
      setGuidedFlowPosition(position * guidedLessonStageCount);
    }
  };

  const moveGuidedFlow = (offset: number) => {
    setGuidedFlowPosition((current) =>
      current === null
        ? null
        : Math.max(
            0,
            Math.min(
              allTopics.length * guidedLessonStageCount - 1,
              current + offset,
            ),
          ),
    );
  };

  const openTopic = (phaseIndex: number, topicIndex: number) => {
    setSelectedTopic({ phaseIndex, topicIndex });
    setSelectedWeek(phaseIndex * 6 + topicIndex + 1);
  };

  const moveTopic = (offset: number) => {
    const topic = allTopics[selectedTopicPosition + offset];
    if (topic) openTopic(topic.phaseIndex, topic.topicIndex);
  };

  const closeWeekGuide = () => {
    setSelectedWeek(null);
    setSelectedTopic(null);
  };

  const toggleComplete = (phaseId: number) => {
    setCompletedPhases((current) => {
      const next = new Set(current);
      if (next.has(phaseId)) next.delete(phaseId);
      else next.add(phaseId);
      return next;
    });
  };

  const togglePhase = (phaseId: number) =>
    setExpandedPhase((current) => (current === phaseId ? null : phaseId));

  const progress = Math.round((completedPhases.size / phases.length) * 100);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        py: { xs: 4, md: 6 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1120,
          mx: "auto",
          backgroundColor: "#ffffff",
          borderRadius: 4,
          boxShadow: "0 24px 80px rgba(15,23,42,0.10)",
          p: { xs: 3, md: 5 },
        }}
      >
        <Box
          sx={{
            mb: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Chip
            label="React Developer Roadmap"
            size="small"
            sx={{
              color: "#556FFF",
              backgroundColor: "rgba(85,111,255,0.10)",
              fontWeight: 600,
              fontSize: 12,
            }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              ml: "auto",
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0 }}>
              React Developer Guide
            </Typography>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/learning")}
              sx={{
                borderRadius: "10px",
                textTransform: "none",
                borderColor: "divider",
                color: "text.secondary",
                fontWeight: 600,
                px: 2.5,
                py: 1,
                whiteSpace: "nowrap",
              }}
            >
              Back
            </Button>
          </Box>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ maxWidth: 680, lineHeight: 1.8 }}
          >
            From HTML and CSS basics to production-ready React applications.
            Explore each phase, open weekly guides, and track your progress.
          </Typography>
        </Box>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {[
            { label: "Phases", value: phases.length },
            { label: "Plan", value: `${plan} weeks` },
            {
              label: "Completed",
              value: `${completedPhases.size}/${phases.length}`,
            },
            { label: "Progress", value: `${progress}%` },
          ].map((stat) => (
            <Grid key={stat.label} size={{ xs: 6, sm: 3 }}>
              <Box
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  backgroundColor: "rgba(85,111,255,0.05)",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ color: "#556FFF", fontWeight: 800 }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 0.5,
            }}
          >
            <Button
              size="small"
              aria-label="Clear React guide progress"
              onClick={() => setCompletedPhases(new Set())}
              sx={{
                minWidth: 0,
                p: 0,
                color: "text.secondary",
                fontSize: "caption.fontSize",
                fontWeight: 400,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Roadmap progress
            </Button>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="caption"
                sx={{ color: "#556FFF", fontWeight: 800 }}
              >
                {progress}%
              </Typography>
              <Button
                size="small"
                onClick={() => setCompletedPhases(new Set())}
                sx={{
                  minWidth: 0,
                  textTransform: "none",
                  color: "#b91c1c",
                  backgroundColor: "#fee2e2",
                  "&:hover": { backgroundColor: "#fecaca" },
                }}
              >
                Clear progress
              </Button>
            </Box>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 99,
              backgroundColor: "rgba(85,111,255,0.12)",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#556FFF",
                borderRadius: 99,
              },
            }}
          />
        </Box>

        <Divider sx={{ mb: 4, borderColor: "rgba(15,23,42,0.08)" }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Choose your pace
            </Typography>
            <Typography variant="body2" color="text.secondary">
              The same four phases adapt to your available study time.
            </Typography>
          </Box>
          <Select
            size="small"
            value={plan}
            onChange={(event) =>
              setPlan(Number(event.target.value) as PlanLength)
            }
          >
            {planOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {plan === 24 && (
          <Box
            sx={{
              mb: 4,
              p: 2.5,
              borderRadius: 3,
              border: "1px solid rgba(85,111,255,0.12)",
              backgroundColor: "rgba(85,111,255,0.025)",
            }}
          >
            <Typography
              variant="caption"
              sx={{ fontWeight: 800, color: "#556FFF" }}
            >
              24-WEEK LEARNING SCHEDULE
            </Typography>
            <Grid container spacing={1} sx={{ mt: 0.5 }}>
              {reactWeeks.map((week) => (
                <Grid key={week.week} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Box
                    sx={{
                      height: "100%",
                      py: 1,
                      pl: 1.25,
                      borderLeft: "3px solid rgba(85,111,255,0.35)",
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>
                      Week {week.week}: {week.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {week.topics.join(" • ")}
                    </Typography>
                    <Button
                      size="small"
                      onClick={() => {
                        setSelectedTopic(null);
                        setSelectedWeek(week.week);
                      }}
                      sx={{
                        display: "block",
                        mt: 0.25,
                        px: 0,
                        minWidth: 0,
                        color: "#556FFF",
                        textTransform: "none",
                        fontWeight: 700,
                      }}
                    >
                      Open weekly guide
                    </Button>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
          Phase schedule
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Click a phase to expand its details, then mark it complete as you
          progress.
        </Typography>
        <Grid container spacing={2} sx={{ mb: 5 }}>
          {phases.map((phase) => {
            const complete = completedPhases.has(phase.id);
            const isExpanded = expandedPhase === phase.id;
            return (
              <Grid key={phase.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    border: `1.5px solid ${
                      isExpanded ? `${phase.color}65` : "rgba(15,23,42,0.08)"
                    }`,
                    boxShadow: "none",
                    opacity: complete ? 0.75 : 1,
                    transition:
                      "transform .18s, box-shadow .18s, border-color .18s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 16px 40px rgba(15,23,42,0.08)",
                    },
                  }}
                >
                  <CardContent>
                    <ButtonBase
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`react-phase-${phase.id}-details`}
                      onClick={() => togglePhase(phase.id)}
                      sx={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.25,
                        p: 0.5,
                        borderRadius: 2,
                        textAlign: "left",
                        "&:focus-visible": {
                          outline: `2px solid ${phase.color}`,
                          outlineOffset: 3,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          flexShrink: 0,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          color: complete ? "#fff" : phase.color,
                          backgroundColor: complete
                            ? phase.color
                            : `${phase.color}18`,
                          fontWeight: 800,
                        }}
                      >
                        {complete ? (
                          <CheckCircleIcon fontSize="small" />
                        ) : (
                          phase.id
                        )}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 800 }}
                        >
                          {phase.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {phase.plan[plan]} · {phase.topics.length} topics
                        </Typography>
                      </Box>
                      <ExpandMoreIcon
                        sx={{
                          flexShrink: 0,
                          color: "text.secondary",
                          transform: isExpanded ? "rotate(180deg)" : "none",
                          transition: "transform .2s",
                        }}
                      />
                    </ButtonBase>
                    <Collapse
                      id={`react-phase-${phase.id}-details`}
                      in={isExpanded}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box
                        sx={{
                          mt: 2,
                          pt: 2,
                          borderTop: "1px solid rgba(15,23,42,0.08)",
                        }}
                      >
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 1.5 }}
                        >
                          {phase.summary}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 800, color: phase.color }}
                        >
                          OBJECTIVES
                        </Typography>
                        <List dense disablePadding sx={{ mb: 1.5 }}>
                          {phase.objectives.map((item) => (
                            <ListItem key={item} disablePadding>
                              <ListItemText
                                primary={item}
                                slotProps={{
                                  primary: { sx: { fontSize: "0.78rem" } },
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 800, color: phase.color }}
                        >
                          TOPICS
                        </Typography>
                        <List dense disablePadding sx={{ mb: 1.5 }}>
                          {phase.topics.map((item, topicIndex) => (
                            <ListItemButton
                              key={item}
                              onClick={() =>
                                openTopic(phase.id - 1, topicIndex)
                              }
                              aria-label={`Open lesson: ${item}`}
                              sx={{ borderRadius: 1, py: 0.25 }}
                            >
                              <ListItemText
                                primary={item}
                                slotProps={{
                                  primary: { sx: { fontSize: "0.78rem" } },
                                }}
                              />
                            </ListItemButton>
                          ))}
                        </List>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => startGuidedFlow(phase.id - 1)}
                          sx={{ mb: 1.5, textTransform: "none" }}
                        >
                          Start guided flow
                        </Button>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 800, color: phase.color }}
                        >
                          PROJECTS
                        </Typography>
                        <List dense disablePadding sx={{ mb: 1.5 }}>
                          {phase.projects.map((item) => (
                            <ListItem key={item} disablePadding>
                              <ListItemText
                                primary={item}
                                slotProps={{
                                  primary: { sx: { fontSize: "0.78rem" } },
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 800, color: phase.color }}
                        >
                          MILESTONE
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5, mb: 1.5, fontSize: "0.78rem" }}
                        >
                          {phase.milestone}
                        </Typography>
                        <Button
                          size="small"
                          onClick={() => toggleComplete(phase.id)}
                          startIcon={complete ? <CheckCircleIcon /> : undefined}
                          sx={{
                            color: phase.color,
                            textTransform: "none",
                            fontWeight: 800,
                          }}
                        >
                          {complete ? "Completed" : "Mark complete"}
                        </Button>
                      </Box>
                    </Collapse>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
          Skills you will build
        </Typography>
        <Grid container spacing={2} sx={{ mb: 5 }}>
          {skills.map((skill) => (
            <Grid key={skill.label} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  boxShadow: "none",
                  border: "1px solid rgba(15,23,42,0.08)",
                }}
              >
                <CardContent>
                  <Box sx={{ color: "#556FFF", mb: 1 }}>{skill.icon}</Box>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {skill.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mb: 1,
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 3,
            backgroundColor: "rgba(85,111,255,0.05)",
            border: "1px solid rgba(85,111,255,0.16)",
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 800, color: "#556FFF", mb: 2 }}
          >
            Your path forward
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Career opportunities
              </Typography>
              <List dense disablePadding>
                {[
                  "React Developer",
                  "Frontend Developer",
                  "Full Stack Developer",
                  "UI Engineer",
                  "JavaScript Developer",
                  "Web Application Developer",
                ].map((role) => (
                  <ListItem key={role} disablePadding sx={{ py: 0.2 }}>
                    <ListItemText primary={role} />
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Tips for success
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.7 }}
              >
                Build projects instead of only watching tutorials. Read the
                official React documentation, understand JavaScript deeply,
                avoid chasing every library, contribute to open source, practice
                explaining your code, learn to read error messages, build a
                portfolio with three to five quality applications, and pair
                program when possible.
              </Typography>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
            Next steps
          </Typography>
          <List dense disablePadding>
            {[
              "Set up Node.js, VS Code, and Git",
              "Choose the 24-week pace and study consistently",
              "Bookmark the official React documentation",
              "Start Phase 1 and build something every week",
              "Commit to coding every day, even for 30 minutes",
            ].map((step) => (
              <ListItem key={step} disablePadding sx={{ py: 0.25 }}>
                <ListItemText primary={step} />
              </ListItem>
            ))}
          </List>
        </Box>

        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button
            onClick={() => {
              navigate("/react-study-plan");
            }}
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.6,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 700,
              backgroundColor: "#556FFF",
              boxShadow: "0 8px 20px rgba(85,111,255,0.20)",
              "&:hover": {
                backgroundColor: "#4055e0",
                boxShadow: "0 14px 32px rgba(85,111,255,0.28)",
                transform: "translateY(-2px)",
              },
              transition: "all .16s",
            }}
          >
            Start learning
          </Button>
        </Box>

        {selectedWeekGuide && (
          <Dialog
            open={selectedWeek !== null}
            onClose={closeWeekGuide}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle sx={{ pr: 7, fontWeight: 800 }}>
              Week {selectedWeekGuide.week}: {selectedWeekGuide.title}
              {selectedTopicTitle && (
                <Typography
                  component="span"
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "block", mt: 0.5 }}
                >
                  {selectedTopicTitle}
                </Typography>
              )}
              <IconButton
                aria-label="Close weekly guide"
                onClick={closeWeekGuide}
                sx={{ position: "absolute", right: 8, top: 8 }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              {selectedTopic ? (
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mb: 0.5 }}
                  >
                    Topic {selectedTopicPosition + 1} of {allTopics.length}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={
                      ((selectedTopicPosition + 1) / allTopics.length) * 100
                    }
                    sx={{ borderRadius: 99 }}
                  />
                </Box>
              ) : (
                <>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 800, mb: 1 }}
                  >
                    Topics
                  </Typography>
                  <List dense disablePadding sx={{ mb: 2 }}>
                    {selectedWeekGuide.topics.map((topic) => (
                      <ListItem key={topic} disablePadding sx={{ py: 0.25 }}>
                        <ListItemText primary={topic} />
                      </ListItem>
                    ))}
                  </List>
                </>
              )}

              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Guide
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ lineHeight: 1.7, mb: 2 }}
              >
                {selectedWeekGuide.theory}
              </Typography>
              <List dense disablePadding sx={{ mb: 2 }}>
                {selectedWeekGuide.keyPoints.map((point) => (
                  <ListItem key={point} disablePadding sx={{ py: 0.25 }}>
                    <ListItemText primary={point} />
                  </ListItem>
                ))}
              </List>

              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Example
              </Typography>
              <Box
                component="pre"
                sx={{
                  m: 0,
                  mb: 3,
                  p: 2,
                  overflowX: "auto",
                  borderRadius: 2,
                  bgcolor: "#f4f7fb",
                  fontSize: 13,
                  lineHeight: 1.6,
                }}
              >
                <code>{selectedWeekGuide.code}</code>
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2 }}>
                Knowledge check
              </Typography>
              {selectedWeekGuide.quizzes.map((quiz, index) => (
                <IndividualQuizCard
                  key={`${selectedWeekGuide.week}-${index}`}
                  quiz={quiz}
                  index={index}
                  color="#556FFF"
                />
              ))}
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
              {selectedTopic && (
                <>
                  <Button
                    onClick={() => moveTopic(-1)}
                    disabled={selectedTopicPosition <= 0}
                  >
                    Previous topic
                  </Button>
                  <Button
                    onClick={() => moveTopic(1)}
                    disabled={selectedTopicPosition >= allTopics.length - 1}
                  >
                    Next topic
                  </Button>
                </>
              )}
              <Button onClick={closeWeekGuide}>Close</Button>
            </DialogActions>
          </Dialog>
        )}
        <GuidedLessonFlow
          open={guidedFlowPosition !== null}
          title={guidedFlowTopic?.topic ?? ""}
          context={
            guidedFlowTopic && guidedFlowWeek !== null
              ? `Week ${guidedFlowWeek}: ${topicGuides[guidedFlowWeek].title}`
              : ""
          }
          lesson={guidedFlowGuide}
          stepIndex={guidedFlowPosition ?? 0}
          stepCount={allTopics.length * guidedLessonStageCount}
          topicIndex={guidedFlowTopicPosition ?? 0}
          topicCount={allTopics.length}
          onClose={() => setGuidedFlowPosition(null)}
          onPrevious={() => moveGuidedFlow(-1)}
          onNext={() => moveGuidedFlow(1)}
        />
      </Box>
    </Box>
  );
};

export default ReactDeveloperRoadmap;
