import { useEffect, useState, type ReactElement } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import CodeIcon from "@mui/icons-material/Code";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LinkIcon from "@mui/icons-material/Link";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import NoteAltIcon from "@mui/icons-material/NoteAlt";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useNavigate } from "react-router-dom";
import IndividualQuizCard from "../JavaGuide/IndividualQuizCard";
import { reactWeeks, type TopicGuide } from "./weeks";

type StudyTab = "topics" | "coding" | "resources" | "notes";
type BooleanMap = Record<string, boolean>;
type NotesMap = Record<number, string>;
type ActiveTabsMap = Record<number, StudyTab>;
type PracticeTarget = {
  week: number;
  index: number;
  title: string;
  task: string;
  color: string;
};

const weekColors = [
  "#556FFF",
  "#4A60E6",
  "#3F51CC",
  "#6366F1",
  "#7C3AED",
  "#8B5CF6",
];

const weekColor = (week: number) => weekColors[(week - 1) % weekColors.length];

const phaseForWeek = (week: number) => {
  if (week <= 3) return "HTML & CSS Foundations";
  if (week <= 6) return "JavaScript Foundations";
  if (week <= 12) return "React Fundamentals";
  if (week <= 18) return "Advanced React";
  return "Deployment and Projects";
};

const readStoredValue = (key: string): unknown => {
  if (typeof window === "undefined") return undefined;

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as unknown) : undefined;
  } catch (error) {
    console.error(`Unable to load React study-plan data for "${key}".`, error);
    return undefined;
  }
};

const readStoredMap = <T extends boolean | string>(
  key: string,
  isValidValue: (value: unknown) => value is T,
): Record<string, T> => {
  const parsed = readStoredValue(key);
  if (parsed === undefined) return {};
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    console.error(`Invalid saved React study-plan data for "${key}".`);
    return {};
  }

  const entries = Object.entries(parsed);
  if (!entries.every(([, value]) => isValidValue(value))) {
    console.error(`Invalid saved React study-plan data for "${key}".`);
    return {};
  }
  return Object.fromEntries(entries) as Record<string, T>;
};

const readStoredBooleanMap = (key: string): BooleanMap =>
  readStoredMap(key, (value): value is boolean => typeof value === "boolean");

const readStoredNotes = (key: string): NotesMap =>
  readStoredMap(key, (value): value is string => typeof value === "string");

const readStoredTabs = (key: string): ActiveTabsMap =>
  readStoredMap(
    key,
    (value): value is StudyTab =>
      value === "topics" ||
      value === "coding" ||
      value === "resources" ||
      value === "notes",
  );

const saveStoredValue = (key: string, value: unknown) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save React study-plan data for "${key}".`, error);
  }
};

const readSelectedWeek = () => {
  const stored = readStoredValue("react-study-selected-week");
  if (stored === undefined) return 1;
  if (
    typeof stored === "number" &&
    Number.isInteger(stored) &&
    stored >= 1 &&
    stored <= reactWeeks.length
  ) {
    return stored;
  }
  console.error("Invalid saved React study-plan week.");
  return 1;
};

const tabDefinitions: {
  key: StudyTab;
  label: string;
  icon: ReactElement;
}[] = [
  {
    key: "topics",
    label: "Topics",
    icon: <MenuBookIcon sx={{ fontSize: 16 }} />,
  },
  { key: "coding", label: "Coding", icon: <CodeIcon sx={{ fontSize: 16 }} /> },
  {
    key: "resources",
    label: "Resources",
    icon: <LinkIcon sx={{ fontSize: 16 }} />,
  },
  { key: "notes", label: "Notes", icon: <NoteAltIcon sx={{ fontSize: 16 }} /> },
];

const resourceItems = [
  {
    label: "HTML, CSS & JavaScript posts",
    description: "Read the existing HTML, CSS, and JavaScript learning posts.",
    route: "/HtmlCss",
  },
  {
    label: "React posts",
    description: "Explore the React posts and examples in this project.",
    route: "/ReactPosts",
  },
];

const theoryPdfs = [
  {
    label: "React theory PDF",
    description: "Open the React reference PDF.",
    href: "/pdfs/React_Interview_Questions.pdf",
  },
  {
    label: "HTML & CSS theory PDF",
    description: "Open the HTML and CSS reference PDF.",
    href: "/pdfs/Front_End_Interview_Questions.pdf",
  },
];

const ReactWeeklyStudyPlan = () => {
  const navigate = useNavigate();
  const [checkedTopics, setCheckedTopics] = useState<BooleanMap>(() =>
    readStoredBooleanMap("react-study-checked-topics"),
  );
  const [checkedCoding, setCheckedCoding] = useState<BooleanMap>(() =>
    readStoredBooleanMap("react-study-checked-coding"),
  );
  const [practiceDrafts, setPracticeDrafts] = useState<Record<string, string>>(
    () =>
      readStoredMap(
        "react-study-practice-drafts",
        (value): value is string => typeof value === "string",
      ),
  );
  const [notes, setNotes] = useState<NotesMap>(() =>
    readStoredNotes("react-study-notes"),
  );
  const [activeTabs, setActiveTabs] = useState<ActiveTabsMap>(() =>
    readStoredTabs("react-study-active-tabs"),
  );
  const [selectedWeekNumber, setSelectedWeekNumber] =
    useState(readSelectedWeek);
  const [expandedGuideTopic, setExpandedGuideTopic] = useState<string | null>(
    null,
  );
  const [practiceTarget, setPracticeTarget] = useState<PracticeTarget | null>(
    null,
  );
  const [practiceCode, setPracticeCode] = useState("");

  useEffect(() => {
    saveStoredValue("react-study-checked-topics", checkedTopics);
  }, [checkedTopics]);

  useEffect(() => {
    saveStoredValue("react-study-checked-coding", checkedCoding);
  }, [checkedCoding]);

  useEffect(() => {
    saveStoredValue("react-study-practice-drafts", practiceDrafts);
  }, [practiceDrafts]);

  useEffect(() => {
    saveStoredValue("react-study-notes", notes);
  }, [notes]);

  useEffect(() => {
    saveStoredValue("react-study-active-tabs", activeTabs);
  }, [activeTabs]);

  useEffect(() => {
    saveStoredValue("react-study-selected-week", selectedWeekNumber);
  }, [selectedWeekNumber]);

  const selectedWeek =
    reactWeeks.find((week) => week.week === selectedWeekNumber) ??
    reactWeeks[0];
  const color = weekColor(selectedWeek.week);

  const getTab = (week: number) => activeTabs[week] ?? "topics";
  const setTab = (week: number, tab: StudyTab) =>
    setActiveTabs((current) => ({ ...current, [week]: tab }));

  const selectWeek = (week: number) => {
    setSelectedWeekNumber(week);
    setTab(week, "topics");
    setExpandedGuideTopic(null);
    if (window.matchMedia("(max-width: 899px)").matches) {
      window.requestAnimationFrame(() => {
        document
          .getElementById("react-selected-week-content")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const toggleCoding = (week: number, index: number) => {
    const key = `${week}-coding-${index}`;
    setCheckedCoding((current) => ({ ...current, [key]: !current[key] }));
  };

  const markSelectedWeekCompleted = () => {
    setCheckedTopics((current) => {
      const next = { ...current };
      selectedWeek.topics.forEach((_, index) => {
        next[`${selectedWeek.week}-topic-${index}`] = true;
      });
      return next;
    });
  };

  const clearProgress = () => {
    setCheckedTopics({});
    setCheckedCoding({});
  };

  const openPractice = (index: number, task: string) => {
    const key = `${selectedWeek.week}-coding-${index}`;
    setPracticeTarget({
      week: selectedWeek.week,
      index,
      title: selectedWeek.title,
      task,
      color,
    });
    setPracticeCode(practiceDrafts[key] ?? "// Write your solution here\n");
  };

  const savePractice = (markComplete: boolean) => {
    if (!practiceTarget) return;

    const key = `${practiceTarget.week}-coding-${practiceTarget.index}`;
    setPracticeDrafts((current) => ({ ...current, [key]: practiceCode }));
    if (markComplete) {
      setCheckedCoding((current) => ({ ...current, [key]: true }));
    }
    setPracticeTarget(null);
  };

  const totalTopics = reactWeeks.reduce(
    (total, week) => total + week.topics.length,
    0,
  );
  const doneTopics = reactWeeks.reduce(
    (total, week) =>
      total +
      week.topics.filter(
        (_, index) => checkedTopics[`${week.week}-topic-${index}`],
      ).length,
    0,
  );
  const overallProgress = Math.round((doneTopics / totalTopics) * 100);

  const weekProgress = (week: TopicGuide) => {
    const complete = week.topics.filter(
      (_, index) => checkedTopics[`${week.week}-topic-${index}`],
    ).length;
    return Math.round((complete / week.topics.length) * 100);
  };

  const activeTab = getTab(selectedWeek.week);
  const codingTasks = [
    `Recreate the example using ${selectedWeek.topics[0]}.`,
    `Extend the example to combine ${selectedWeek.topics
      .slice(1, 3)
      .join(" and ")}.`,
    `Build a small ${selectedWeek.title.toLowerCase()} demo and explain how each part works.`,
  ];

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at 8% 0%, rgba(99,102,241,0.16), transparent 30rem), radial-gradient(circle at 92% 18%, rgba(236,72,153,0.08), transparent 24rem), #f6f7fc",
          py: { xs: 2, md: 4 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              mb: 2.5,
              p: { xs: 2, sm: 3, md: 3.5 },
              borderRadius: { xs: 3, md: 4 },
              color: "#fff",
              background:
                "linear-gradient(125deg, #312e81 0%, #4f46e5 48%, #7c3aed 100%)",
              boxShadow: "0 18px 44px rgba(79,70,229,0.22)",
              "&::before": {
                content: '""',
                position: "absolute",
                width: 290,
                height: 290,
                right: { xs: -150, md: -40 },
                top: -150,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.10)",
                pointerEvents: "none",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                width: 180,
                height: 180,
                right: { xs: 60, md: 220 },
                bottom: -135,
                borderRadius: "50%",
                background: "rgba(244,114,182,0.18)",
                pointerEvents: "none",
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/react-guide")}
                sx={{
                  mb: { xs: 2, sm: 2.5 },
                  borderRadius: 2,
                  textTransform: "none",
                  borderColor: "rgba(255,255,255,0.42)",
                  color: "rgba(255,255,255,0.92)",
                  fontWeight: 600,
                  "&:hover": {
                    borderColor: "#fff",
                    backgroundColor: "rgba(255,255,255,0.10)",
                  },
                }}
              >
                Back to Roadmap
              </Button>

              <Typography
                variant="h3"
                sx={{
                  maxWidth: 740,
                  fontWeight: 850,
                  mb: 1,
                  letterSpacing: "-0.045em",
                  lineHeight: 1.1,
                  fontSize: { xs: "1.9rem", sm: "2.45rem", md: "2.85rem" },
                }}
              >
                Build your React skills.
                <Box component="span" sx={{ color: "#fbcfe8" }}>
                  {" "}
                  One week at a time.
                </Box>
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 1.75,
                  maxWidth: 660,
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: 1.6,
                  fontSize: { xs: 14, sm: 16 },
                }}
              >
                Learn with React topics, coding exercises, curated posts, theory
                PDFs, and personal notes.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                {["24 weeks", "Hands-on practice", "Your own pace"].map(
                  (item) => (
                    <Chip
                      key={item}
                      label={item}
                      size="small"
                      sx={{
                        color: "rgba(255,255,255,0.92)",
                        backgroundColor: "rgba(255,255,255,0.11)",
                        border: "1px solid rgba(255,255,255,0.16)",
                        fontWeight: 600,
                      }}
                    />
                  ),
                )}
                <Button
                  variant="contained"
                  endIcon={<PlayArrowIcon />}
                  onClick={() => {
                    selectWeek(1);
                    document
                      .getElementById("react-study-workspace")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  sx={{
                    ml: { xs: 0, sm: 1 },
                    px: 2.25,
                    py: 1,
                    borderRadius: 2,
                    color: "#4338ca",
                    backgroundColor: "#fff",
                    textTransform: "none",
                    fontWeight: 800,
                    boxShadow: "0 8px 20px rgba(30,27,75,0.20)",
                    "&:hover": {
                      backgroundColor: "#f5f3ff",
                      transform: "translateY(-1px)",
                      boxShadow: "0 10px 24px rgba(30,27,75,0.25)",
                    },
                  }}
                >
                  Start week 1
                </Button>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              p: { xs: 2, sm: 2.5, md: 3 },
              borderRadius: 3,
              background: "linear-gradient(135deg, #fff 0%, #f5f3ff 100%)",
              border: "1px solid rgba(99,102,241,0.12)",
              mb: 3.5,
              display: "flex",
              alignItems: "center",
              gap: { xs: 1.5, sm: 3 },
              flexWrap: "wrap",
              boxShadow: "0 12px 30px rgba(49,46,129,0.07)",
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                display: "grid",
                placeItems: "center",
                borderRadius: 2.5,
                color: "#fff",
                background: "linear-gradient(145deg, #f59e0b, #f97316)",
                boxShadow: "0 8px 18px rgba(249,115,22,0.24)",
              }}
            >
              <EmojiEventsIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 180 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 0.75,
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 800, color: "#1e1b4b" }}>
                    Your progress
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {overallProgress === 0
                      ? "Every expert starts with one small step."
                      : overallProgress === 100
                        ? "Incredible work — you completed the whole plan!"
                        : "Nice momentum. Keep stacking those wins!"}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 99,
                    fontWeight: 800,
                    color: "#4f46e5",
                    backgroundColor: "rgba(99,102,241,0.10)",
                  }}
                >
                  {doneTopics}/{totalTopics} topics
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={overallProgress}
                sx={{
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: "rgba(99,102,241,0.12)",
                  "& .MuiLinearProgress-bar": {
                    background:
                      "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)",
                    borderRadius: 99,
                  },
                }}
              />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#4f46e5",
                letterSpacing: "-0.05em",
              }}
            >
              {overallProgress}%
            </Typography>
            <Button
              variant="outlined"
              color="error"
              size="small"
              disabled={
                !Object.values(checkedTopics).some(Boolean) &&
                !Object.values(checkedCoding).some(Boolean)
              }
              onClick={clearProgress}
              sx={{ textTransform: "none", fontWeight: 700 }}
            >
              Clear progress
            </Button>
          </Box>

          <Box
            id="react-study-workspace"
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "280px minmax(0, 1fr)" },
              gap: 2.5,
              alignItems: "start",
            }}
          >
            <Box
              component="nav"
              aria-label="React study plan weeks"
              sx={{
                position: { md: "sticky" },
                top: 20,
                p: 1.5,
                borderRadius: 3,
                border: "1px solid rgba(99,102,241,0.12)",
                background: "rgba(255,255,255,0.94)",
                boxShadow: "0 12px 30px rgba(49,46,129,0.06)",
              }}
            >
              <Box sx={{ px: 0.75, pt: 0.5, pb: 1.25 }}>
                <Typography sx={{ fontWeight: 800, color: "#1e1b4b" }}>
                  Choose a week
                </Typography>
              </Box>
              <Stack
                spacing={0.75}
                sx={{
                  maxHeight: { xs: 330, md: "calc(100vh - 200px)" },
                  overflowY: "auto",
                  pr: 0.5,
                }}
              >
                {reactWeeks.map((week) => {
                  const progress = weekProgress(week);
                  const selected = selectedWeek.week === week.week;
                  const weekAccent = weekColor(week.week);

                  return (
                    <Button
                      key={week.week}
                      fullWidth
                      aria-pressed={selected}
                      onClick={() => selectWeek(week.week)}
                      sx={{
                        justifyContent: "flex-start",
                        px: 1,
                        py: 1,
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: selected
                          ? `${weekAccent}50`
                          : "transparent",
                        color: "text.primary",
                        backgroundColor: selected
                          ? `${weekAccent}0d`
                          : "transparent",
                        textAlign: "left",
                        textTransform: "none",
                        "&:hover": { backgroundColor: `${weekAccent}10` },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.25,
                          width: "100%",
                          minWidth: 0,
                        }}
                      >
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            flexShrink: 0,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 1.75,
                            color: weekAccent,
                            background: `linear-gradient(145deg, ${weekAccent}24, ${weekAccent}10)`,
                            fontSize: 11,
                            fontWeight: 800,
                          }}
                        >
                          W{String(week.week).padStart(2, "0")}
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              display: "block",
                              overflow: "hidden",
                              fontWeight: selected ? 800 : 600,
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {week.title}
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{
                              mt: 0.75,
                              height: 4,
                              borderRadius: 99,
                              backgroundColor: `${weekAccent}18`,
                              "& .MuiLinearProgress-bar": {
                                backgroundColor: weekAccent,
                                borderRadius: 99,
                              },
                            }}
                          />
                        </Box>
                        {progress === 100 && (
                          <CheckCircleIcon
                            sx={{
                              flexShrink: 0,
                              color: "#059669",
                              fontSize: 18,
                            }}
                          />
                        )}
                      </Box>
                    </Button>
                  );
                })}
              </Stack>
            </Box>

            <Box id="react-selected-week-content" sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  overflow: "hidden",
                  borderRadius: 3,
                  border: `1px solid ${color}30`,
                  backgroundColor: "#fff",
                  boxShadow: "0 16px 38px rgba(49,46,129,0.08)",
                }}
              >
                <Box
                  component="header"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: { xs: 1.5, sm: 2 },
                    px: { xs: 1.75, sm: 2.5 },
                    py: { xs: 2, sm: 2.5 },
                    background: `linear-gradient(110deg, ${color}14, #fff 76%)`,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 48, sm: 56 },
                      height: { xs: 48, sm: 56 },
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2.5,
                      color,
                      background: `linear-gradient(145deg, ${color}2c, ${color}12)`,
                      boxShadow: `inset 0 0 0 1px ${color}18`,
                      fontWeight: 900,
                    }}
                  >
                    W{String(selectedWeek.week).padStart(2, "0")}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.75,
                        flexWrap: "wrap",
                        mb: 0.5,
                      }}
                    >
                      <Chip
                        label={phaseForWeek(selectedWeek.week)}
                        size="small"
                        sx={{
                          height: 22,
                          color,
                          backgroundColor: `${color}16`,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        Mon – Fri · {selectedWeek.topics.length} topics
                      </Typography>
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#1e1b4b",
                        fontWeight: 850,
                        letterSpacing: "-0.025em",
                        lineHeight: 1.25,
                      }}
                    >
                      {selectedWeek.title}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: { xs: "none", sm: "block" },
                      minWidth: 100,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: "block", mb: 0.5, textAlign: "right" }}
                    >
                      {weekProgress(selectedWeek)}% complete
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={weekProgress(selectedWeek)}
                      sx={{
                        height: 6,
                        borderRadius: 99,
                        backgroundColor: `${color}18`,
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: color,
                          borderRadius: 99,
                        },
                      }}
                    />
                  </Box>
                </Box>

                <Box sx={{ p: { xs: 1.5, sm: 2.5 } }}>
                  <Divider sx={{ mb: 2 }} />
                  <Tabs
                    value={activeTab}
                    onChange={(_, value: StudyTab) =>
                      setTab(selectedWeek.week, value)
                    }
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                      mb: 2,
                      minHeight: 44,
                      p: 0.5,
                      borderRadius: 2.5,
                      backgroundColor: `${color}08`,
                      "& .MuiTabs-flexContainer": { gap: 0.5 },
                      "& .MuiTab-root": {
                        minHeight: 40,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: 13,
                        gap: 0.5,
                        px: { xs: 1.25, sm: 1.75 },
                        borderRadius: 2,
                        color: "text.secondary",
                        "&:hover": {
                          color,
                          backgroundColor: `${color}0d`,
                        },
                        "&.Mui-selected": {
                          color: "#fff !important",
                          backgroundColor: color,
                          boxShadow: `0 4px 10px ${color}30`,
                        },
                      },
                      "& .MuiTabs-indicator": { display: "none" },
                    }}
                  >
                    {tabDefinitions.map((tab) => (
                      <Tab
                        key={tab.key}
                        value={tab.key}
                        label={tab.label}
                        icon={tab.icon}
                        iconPosition="start"
                      />
                    ))}
                  </Tabs>

                  {activeTab === "topics" && (
                    <Box sx={{ display: "grid", gap: 2 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                        Topics to complete
                      </Typography>
                      {selectedWeek.topics.map((topic, index) => {
                        const key = `${selectedWeek.week}-topic-${index}`;

                        return (
                          <Box
                            key={topic}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 1.25,
                              p: 1.5,
                              borderRadius: 2,
                              border: "1px solid rgba(15,23,42,0.08)",
                              backgroundColor: "#fff",
                            }}
                          >
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Typography
                                variant="body2"
                                sx={{
                                  lineHeight: 1.6,
                                }}
                              >
                                {topic}
                              </Typography>
                              <Button
                                size="small"
                                startIcon={
                                  <MenuBookIcon sx={{ fontSize: 16 }} />
                                }
                                onClick={() =>
                                  setExpandedGuideTopic((current) =>
                                    current === key ? null : key,
                                  )
                                }
                                sx={{
                                  mt: 0.5,
                                  px: 1,
                                  py: 0.25,
                                  minWidth: 0,
                                  borderRadius: 2,
                                  border: `1px solid ${color}30`,
                                  color:
                                    expandedGuideTopic === key
                                      ? color
                                      : "text.secondary",
                                  fontSize: 12,
                                  fontWeight: 700,
                                  textTransform: "none",
                                  "&:hover": {
                                    backgroundColor: `${color}10`,
                                    borderColor: `${color}70`,
                                  },
                                }}
                              >
                                {expandedGuideTopic === key
                                  ? "Hide guide"
                                  : "Read guide"}
                              </Button>
                              {expandedGuideTopic === key && (
                                <Box
                                  sx={{
                                    mt: 1.25,
                                    p: 2,
                                    borderRadius: 2,
                                    border: `1.5px solid ${color}30`,
                                    backgroundColor: `${color}05`,
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 700,
                                      color,
                                      display: "block",
                                      mb: 0.5,
                                    }}
                                  >
                                    Guide: {topic}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    sx={{ lineHeight: 1.7, mb: 1.5 }}
                                  >
                                    {selectedWeek.theory}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 700,
                                      color,
                                      display: "block",
                                      mb: 0.5,
                                    }}
                                  >
                                    Key points
                                  </Typography>
                                  <Box
                                    component="ul"
                                    sx={{ pl: 2.5, mb: 1.5, mt: 0 }}
                                  >
                                    {selectedWeek.keyPoints.map((point) => (
                                      <Typography
                                        key={point}
                                        component="li"
                                        variant="body2"
                                        sx={{ lineHeight: 1.7 }}
                                      >
                                        {point}
                                      </Typography>
                                    ))}
                                  </Box>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 700,
                                      color,
                                      display: "block",
                                      mb: 0.5,
                                    }}
                                  >
                                    Code example
                                  </Typography>
                                  <Box
                                    component="pre"
                                    sx={{
                                      backgroundColor: "rgba(15,23,42,0.04)",
                                      borderRadius: 1.5,
                                      p: 1.5,
                                      fontSize: 12,
                                      fontFamily: "monospace",
                                      overflowX: "auto",
                                      lineHeight: 1.6,
                                      mb: 1.5,
                                      whiteSpace: "pre",
                                    }}
                                  >
                                    <code>{selectedWeek.code}</code>
                                  </Box>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      fontWeight: 700,
                                      color,
                                      display: "block",
                                      mb: 0.5,
                                    }}
                                  >
                                    Quick quiz
                                  </Typography>
                                  {selectedWeek.quizzes.map(
                                    (quiz, quizIndex) => (
                                      <IndividualQuizCard
                                        key={`${key}-${quizIndex}`}
                                        quiz={quiz}
                                        index={quizIndex}
                                        color={color}
                                      />
                                    ),
                                  )}
                                </Box>
                              )}
                            </Box>
                          </Box>
                        );
                      })}

                      <Box sx={{ mt: 1 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 800, mb: 1.5 }}
                        >
                          Knowledge check
                        </Typography>
                        {selectedWeek.quizzes.map((quiz, index) => (
                          <IndividualQuizCard
                            key={`${selectedWeek.week}-${index}`}
                            quiz={quiz}
                            index={index}
                            color={color}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}

                  {activeTab === "coding" && (
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ mb: 1.5, display: "block" }}
                      >
                        Practice the concepts in your editor, then mark each
                        task complete.
                      </Typography>
                      <Box
                        component="pre"
                        sx={{
                          m: 0,
                          mb: 2,
                          p: 2,
                          overflowX: "auto",
                          borderRadius: 2,
                          bgcolor: "#f4f7fb",
                          fontSize: 13,
                          lineHeight: 1.6,
                        }}
                      >
                        <code>{selectedWeek.code}</code>
                      </Box>
                      {codingTasks.map((task, index) => {
                        const key = `${selectedWeek.week}-coding-${index}`;
                        const complete = !!checkedCoding[key];

                        return (
                          <Box
                            key={key}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 1.5,
                              p: 1.5,
                              mb: 1,
                              borderRadius: 2,
                              border: "1.5px solid",
                              borderColor: complete
                                ? `${color}40`
                                : "rgba(15,23,42,0.08)",
                              backgroundColor: complete ? `${color}06` : "#fff",
                              transition: "all .18s",
                              "&:hover": {
                                borderColor: `${color}65`,
                                boxShadow: `0 5px 14px ${color}10`,
                              },
                            }}
                          >
                            <Checkbox
                              checked={complete}
                              onChange={() =>
                                toggleCoding(selectedWeek.week, index)
                              }
                              size="small"
                              sx={{
                                p: 0,
                                color: "action.disabled",
                                "&.Mui-checked": { color },
                              }}
                            />
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: 1,
                                  mb: 0.5,
                                  flexWrap: "wrap",
                                }}
                              >
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color,
                                    fontWeight: 700,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.75,
                                  }}
                                >
                                  <CodeIcon sx={{ fontSize: 15 }} />
                                  Challenge {index + 1}
                                </Typography>
                                <Button
                                  size="small"
                                  startIcon={
                                    <PlayArrowIcon sx={{ fontSize: 16 }} />
                                  }
                                  onClick={() => openPractice(index, task)}
                                  sx={{
                                    fontSize: 11,
                                    textTransform: "none",
                                    fontWeight: 700,
                                    color,
                                    border: `1.5px solid ${color}40`,
                                    borderRadius: 99,
                                    px: 1.25,
                                    py: 0.25,
                                    minWidth: 0,
                                    "&:hover": {
                                      backgroundColor: `${color}10`,
                                      borderColor: color,
                                    },
                                  }}
                                >
                                  Practice
                                </Button>
                              </Box>
                              <Typography
                                variant="body2"
                                sx={{ lineHeight: 1.6 }}
                              >
                                {task}
                              </Typography>
                            </Box>
                          </Box>
                        );
                      })}
                    </Box>
                  )}

                  {activeTab === "resources" && (
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ mb: 1.5, display: "block" }}
                      >
                        Posts and theory PDFs for this learning journey.
                      </Typography>
                      <Grid container spacing={1.5}>
                        {resourceItems.map((resource) => (
                          <Grid key={resource.route} size={{ xs: 12, sm: 6 }}>
                            <Button
                              fullWidth
                              onClick={() => navigate(resource.route)}
                              sx={{
                                minHeight: 84,
                                display: "flex",
                                justifyContent: "flex-start",
                                alignItems: "flex-start",
                                gap: 1.5,
                                p: 1.5,
                                borderRadius: 2,
                                border: "1.5px solid rgba(15,23,42,0.08)",
                                textAlign: "left",
                                textTransform: "none",
                                color: "text.primary",
                                "&:hover": {
                                  borderColor: color,
                                  backgroundColor: `${color}06`,
                                  transform: "translateY(-2px)",
                                  boxShadow: "0 4px 16px rgba(15,23,42,0.06)",
                                },
                              }}
                            >
                              <LinkIcon
                                sx={{ color, fontSize: 18, mt: 0.25 }}
                              />
                              <Box>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, lineHeight: 1.4 }}
                                >
                                  {resource.label}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", mt: 0.5 }}
                                >
                                  {resource.description}
                                </Typography>
                              </Box>
                            </Button>
                          </Grid>
                        ))}
                        {theoryPdfs.map((resource) => (
                          <Grid key={resource.href} size={{ xs: 12, sm: 6 }}>
                            <Box
                              component="a"
                              href={resource.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              sx={{
                                minHeight: 84,
                                display: "flex",
                                alignItems: "flex-start",
                                gap: 1.5,
                                p: 1.5,
                                borderRadius: 2,
                                border: "1.5px solid rgba(15,23,42,0.08)",
                                textDecoration: "none",
                                color: "text.primary",
                                transition: "all .15s",
                                "&:hover": {
                                  borderColor: color,
                                  backgroundColor: `${color}06`,
                                  transform: "translateY(-2px)",
                                  boxShadow: "0 4px 16px rgba(15,23,42,0.06)",
                                },
                              }}
                            >
                              <MenuBookIcon
                                sx={{ color, fontSize: 18, mt: 0.25 }}
                              />
                              <Box>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, lineHeight: 1.4 }}
                                >
                                  {resource.label}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", mt: 0.5 }}
                                >
                                  {resource.description}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  )}

                  {activeTab === "notes" && (
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ mb: 1.5, display: "block" }}
                      >
                        Your notes are saved in this browser for this week.
                      </Typography>
                      <TextField
                        multiline
                        minRows={7}
                        fullWidth
                        placeholder="Write your study notes, questions, or key takeaways..."
                        value={notes[selectedWeek.week] ?? ""}
                        onChange={(event) =>
                          setNotes((current) => ({
                            ...current,
                            [selectedWeek.week]: event.target.value,
                          }))
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            fontSize: 14,
                            "&:hover fieldset": { borderColor: color },
                            "&.Mui-focused fieldset": { borderColor: color },
                          },
                        }}
                      />
                      {notes[selectedWeek.week] && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mt: 1, display: "block" }}
                        >
                          {notes[selectedWeek.week].length} characters saved.
                        </Typography>
                      )}
                    </Box>
                  )}
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    p: { xs: 1.5, sm: 2.5 },
                    borderTop: "1px solid rgba(15,23,42,0.08)",
                  }}
                >
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    disabled={selectedWeek.week === 1}
                    onClick={() => selectWeek(selectedWeek.week - 1)}
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 700,
                      borderColor: `${color}45`,
                      color,
                    }}
                  >
                    Previous week
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<CheckCircleIcon />}
                    disabled={weekProgress(selectedWeek) === 100}
                    onClick={markSelectedWeekCompleted}
                    sx={{
                      flex: { xs: 1, sm: "initial" },
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 700,
                      backgroundColor:
                        weekProgress(selectedWeek) === 100 ? "#10b981" : color,
                      "&:hover": {
                        backgroundColor:
                          weekProgress(selectedWeek) === 100
                            ? "#10b981"
                            : color,
                      },
                    }}
                  >
                    {weekProgress(selectedWeek) === 100
                      ? "Week completed"
                      : "Mark as completed"}
                  </Button>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    disabled={selectedWeek.week === reactWeeks.length}
                    onClick={() => selectWeek(selectedWeek.week + 1)}
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 700,
                      backgroundColor: color,
                      "&:hover": { backgroundColor: "#4055e0" },
                    }}
                  >
                    Next week
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Ready to review your roadmap?
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate("/react-guide")}
              sx={{
                px: 5,
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 700,
                backgroundColor: "#556FFF",
                "&:hover": { backgroundColor: "#4055e0" },
              }}
            >
              Back to Roadmap
            </Button>
          </Box>
        </Box>
      </Box>
      <Dialog
        open={practiceTarget !== null}
        onClose={() => setPracticeTarget(null)}
        fullWidth
        maxWidth="md"
      >
        {practiceTarget && (
          <>
            <DialogTitle
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                borderBottom: "1px solid rgba(15,23,42,0.08)",
                py: 1.5,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{ fontWeight: 800, fontSize: 16, lineHeight: 1.2 }}
                >
                  Practice: Challenge {practiceTarget.index + 1}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Week {practiceTarget.week} · {practiceTarget.title}
                </Typography>
              </Box>
              <IconButton
                aria-label="Close practice workspace"
                onClick={() => setPracticeTarget(null)}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  color: practiceTarget.color,
                  display: "block",
                  mb: 0.5,
                }}
              >
                Coding question
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.6, mb: 2 }}>
                {practiceTarget.task}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 1 }}
              >
                Draft your solution here, then run it in your local editor.
                Drafts are saved when you choose Save draft or Mark as done.
              </Typography>
              <TextField
                multiline
                minRows={12}
                maxRows={20}
                fullWidth
                value={practiceCode}
                onChange={(event) => setPracticeCode(event.target.value)}
                spellCheck={false}
                slotProps={{ htmlInput: { "aria-label": "Practice code editor" } }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    fontFamily: "monospace",
                    fontSize: 13,
                    backgroundColor: "#0f172a",
                    color: "#e2e8f0",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
                    "&:hover fieldset": { borderColor: practiceTarget.color },
                    "&.Mui-focused fieldset": {
                      borderColor: practiceTarget.color,
                    },
                  },
                  "& textarea": { color: "#e2e8f0" },
                }}
              />
            </DialogContent>
            <DialogActions sx={{ px: 2.5, py: 1.5 }}>
              <Button
                onClick={() => savePractice(false)}
                sx={{ textTransform: "none", fontWeight: 700 }}
              >
                Save draft
              </Button>
              <Button
                variant="contained"
                startIcon={<CheckCircleIcon />}
                onClick={() => savePractice(true)}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  backgroundColor: practiceTarget.color,
                  "&:hover": {
                    backgroundColor: practiceTarget.color,
                    opacity: 0.9,
                  },
                }}
              >
                Mark as done & close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

export default ReactWeeklyStudyPlan;
