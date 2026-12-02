import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";
import IndividualQuizCard from "../pages/JavaGuide/IndividualQuizCard";

type GuidedLessonFlowProps = {
  open: boolean;
  title: string;
  context: string;
  lesson?: {
    theory: string;
    keyPoints: string[];
    code: string;
    quizzes: {
      question: string;
      options: string[];
      correctIndex: number;
      explanation?: string;
    }[];
  };
  stepIndex: number;
  stepCount: number;
  topicIndex: number;
  topicCount: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

const flowStages = ["Understand", "See an example", "Check your learning"];
export const guidedLessonStageCount = flowStages.length;

const GuidedLessonFlow = ({
  open,
  title,
  context,
  lesson,
  stepIndex,
  stepCount,
  topicIndex,
  topicCount,
  onClose,
  onPrevious,
  onNext,
}: GuidedLessonFlowProps) => {
  const stageIndex = stepIndex % flowStages.length;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {title}
        <Typography
          component="span"
          variant="body2"
          color="text.secondary"
          sx={{ display: "block", mt: 0.5 }}
        >
          {context} · Topic {topicIndex + 1} of {topicCount} · Step{" "}
          {stageIndex + 1} of {flowStages.length}
        </Typography>
      </DialogTitle>
      <DialogContent dividers>
        <LinearProgress
          variant="determinate"
          value={((stepIndex + 1) / stepCount) * 100}
          sx={{ mb: 2, borderRadius: 99 }}
        />
        <Stepper activeStep={stageIndex} alternativeLabel sx={{ mb: 3 }}>
          {flowStages.map((stage) => (
            <Step key={stage}>
              <StepLabel>{stage}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {lesson ? (
          <>
            {stageIndex === 0 && (
              <>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 800, mb: 1 }}
                >
                  Understand the concept
                </Typography>
                <Typography
                  color="text.secondary"
                  sx={{ lineHeight: 1.7, mb: 2 }}
                >
                  {lesson.theory}
                </Typography>
                <List dense disablePadding sx={{ mb: 2 }}>
                  {lesson.keyPoints.map((point) => (
                    <ListItem key={point} disablePadding sx={{ py: 0.25 }}>
                      <ListItemText primary={point} />
                    </ListItem>
                  ))}
                </List>
              </>
            )}
            {stageIndex === 1 && (
              <>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 800, mb: 1 }}
                >
                  See an example
                </Typography>
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    p: 2,
                    overflowX: "auto",
                    borderRadius: 2,
                    bgcolor: "#f4f7fb",
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <code>{lesson.code}</code>
                </Box>
              </>
            )}
            {stageIndex === 2 && (
              <>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 800, mb: 2 }}
                >
                  Check your learning
                </Typography>
                {lesson.quizzes.map((quiz, index) => (
                  <IndividualQuizCard
                    key={`${title}-${stepIndex}-${index}`}
                    quiz={quiz}
                    index={index}
                    color="#556FFF"
                  />
                ))}
              </>
            )}
          </>
        ) : (
          <Typography color="text.secondary">
            Lesson content for this topic is not available yet.
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onPrevious} disabled={stepIndex <= 0}>
          Previous step
        </Button>
        <Button onClick={onNext} disabled={stepIndex >= stepCount - 1}>
          Next step
        </Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default GuidedLessonFlow;
