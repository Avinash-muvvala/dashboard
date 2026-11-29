import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, MouseEvent, PointerEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DownloadIcon from "@mui/icons-material/Download";
import DrawIcon from "@mui/icons-material/Draw";
import HighlightIcon from "@mui/icons-material/Highlight";
import CropSquareIcon from "@mui/icons-material/CropSquare";
import FontDownloadIcon from "@mui/icons-material/FontDownload";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import UndoIcon from "@mui/icons-material/Undo";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import fontkit from "@pdf-lib/fontkit";
import {
  LineCapStyle,
  PDFDocument,
  StandardFonts,
  degrees,
  rgb,
} from "pdf-lib";
import type { PDFFont, PDFPage } from "pdf-lib";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { useNavigate } from "react-router-dom";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

// ---- Fonts ----
const standardFamilies = ["Helvetica", "Times Roman", "Courier"] as const;
type StandardFamily = (typeof standardFamilies)[number];
// Any standard family name, or the name of a loaded custom (TTF/OTF) font.
type FontFamily = string;
const pdfFonts: Record<StandardFamily, StandardFonts> = {
  Helvetica: StandardFonts.Helvetica,
  "Times Roman": StandardFonts.TimesRoman,
  Courier: StandardFonts.Courier,
};
const isStandardFamily = (family: string): family is StandardFamily =>
  (standardFamilies as readonly string[]).includes(family);

// Unicode fallback font, served from your app's public folder.
// Put NotoSans-Regular.ttf at public/fonts/NotoSans-Regular.ttf.
const UNICODE_FONT_NAME = "Noto Sans";
const UNICODE_FONT_URL = "/fonts/NotoSans-Regular.ttf";

type ParsedFont = {
  unitsPerEm: number;
  ascent: number;
  descent: number;
  familyName?: string;
  hasGlyphForCodePoint: (codePoint: number) => boolean;
};
type CustomFont = {
  name: string;
  cssFamily: string;
  bytes: Uint8Array;
  parsed: ParsedFont;
  baselineRatio: number;
};

// Characters the 14 standard PDF fonts can encode (WinAnsi).
const WIN_ANSI_EXTRA = new Set(
  Array.from("€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ").map(
    (char) => char.codePointAt(0) as number,
  ),
);
const isWinAnsiCodePoint = (codePoint: number) =>
  (codePoint >= 0x20 && codePoint <= 0x7e) ||
  (codePoint >= 0xa0 && codePoint <= 0xff) ||
  WIN_ANSI_EXTRA.has(codePoint);
const LINE_BREAKS = new Set([0x0a, 0x0d]);
// Scripts that need glyph shaping, which pdf-lib does not do.
const COMPLEX_SCRIPT = /[\u0590-\u08FF\u0900-\u0DFF\u0E00-\u0FFF\u1000-\u109F]/;

const normalizeText = (value: string) => value.replace(/\t/g, "    ");

class ExportError extends Error {}

// ---- Layout constants shared by the preview and the exported PDF ----
const LINE_HEIGHT = 1.2;
// Distance (in em) from the top of a 1.2 line box to the text baseline for
// the browser fonts used in the preview. Custom fonts compute their own.
const STANDARD_BASELINE_RATIO: Record<StandardFamily, number> = {
  Helvetica: 0.95,
  "Times Roman": 0.94,
  Courier: 0.87,
};
// Where the baseline sits inside a pdf.js text-layer box (top + ~0.78 * height).
const PDF_TEXT_BASELINE_RATIO = 0.78;
const DRAW_THICKNESS_PT = 2;
const SHAPE_THICKNESS_PT = 1.5;
const COMMENT_WIDTH_RATIO = 0.3;
const COMMENT_PADDING_PT = 5;
const REPLACEMENT_PADDING_PT = 0.8;
const DEFAULT_PAGE_WIDTH_PT = 612;
const DEFAULT_INK_COLOR = "#174b38";

type Point = { x: number; y: number };
type MaskRectangle = Point & { width: number; height: number };
// For text and replacement annotations, x is the left edge and y is the
// text BASELINE (both normalized 0..1 relative to the displayed page).
type TextAnnotation = {
  kind: "text";
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  fontFamily: FontFamily;
  fontSize: number;
};
type ReplacementAnnotation = {
  kind: "replacement";
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  fontFamily: FontFamily;
  fontSize: number;
  masks: MaskRectangle[];
};
type HighlightAnnotation = {
  kind: "highlight";
  id: number;
  masks: MaskRectangle[];
  color: string;
};
type ShapeAnnotation = {
  kind: "shape";
  id: number;
  shape: "rectangle" | "ellipse" | "line";
  start: Point;
  end: Point;
  color: string;
};
// For comments, x/y is the top-left corner of the note box.
type CommentAnnotation = {
  kind: "comment";
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  fontFamily: FontFamily;
  fontSize: number;
};
type DrawingAnnotation = {
  kind: "drawing";
  id: number;
  points: Point[];
  color: string;
};
type Annotation =
  | TextAnnotation
  | ReplacementAnnotation
  | HighlightAnnotation
  | ShapeAnnotation
  | CommentAnnotation
  | DrawingAnnotation;
type PendingReplacement = {
  originalText: string;
  masks: MaskRectangle[];
};
type DetectedTextStyle = {
  name: string;
  size: number;
  family?: FontFamily;
};

const getPagePoint = (
  event: MouseEvent<HTMLDivElement> | PointerEvent<HTMLDivElement>,
): Point => {
  const bounds = event.currentTarget.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
    y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)),
  };
};

const getMaskRectangles = (
  rectangles: DOMRect[],
  pageBounds: DOMRect,
): MaskRectangle[] =>
  rectangles
    .filter(
      (rect) =>
        rect.width > 0 &&
        rect.height > 0 &&
        rect.right > pageBounds.left &&
        rect.left < pageBounds.right &&
        rect.bottom > pageBounds.top &&
        rect.top < pageBounds.bottom,
    )
    .map((rect) => {
      const left = Math.max(rect.left, pageBounds.left);
      const top = Math.max(rect.top, pageBounds.top);
      const right = Math.min(rect.right, pageBounds.right);
      const bottom = Math.min(rect.bottom, pageBounds.bottom);
      return {
        x: (left - pageBounds.left) / pageBounds.width,
        y: (top - pageBounds.top) / pageBounds.height,
        width: (right - left) / pageBounds.width,
        height: (bottom - top) / pageBounds.height,
      };
    });

const getPdfColor = (hex: string) => {
  const value = hex.replace("#", "");
  return rgb(
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
  );
};

const getHexColor = (cssColor: string): string | null => {
  const channels = cssColor.match(/[\d.]+/g)?.slice(0, 3);
  if (!channels || channels.length !== 3) return null;

  const hexChannels = channels.map((channel) => {
    const value = Number(channel);
    if (!Number.isFinite(value)) return null;
    return Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, "0");
  });
  if (hexChannels.some((channel) => channel === null)) return null;
  return `#${hexChannels.join("")}`;
};

// ---- Mapping preview coordinates onto the real PDF page ----
type PageFrame = {
  left: number;
  bottom: number;
  width: number;
  height: number;
  rotation: 0 | 90 | 180 | 270;
  displayWidth: number;
  displayHeight: number;
};

const getPageFrame = (page: PDFPage): PageFrame => {
  const box = page.getCropBox();
  const angle =
    (((Math.round(page.getRotation().angle / 90) * 90) % 360) + 360) % 360;
  const rotation = angle as PageFrame["rotation"];
  const swap = rotation === 90 || rotation === 270;
  return {
    left: box.x,
    bottom: box.y,
    width: box.width,
    height: box.height,
    rotation,
    displayWidth: swap ? box.height : box.width,
    displayHeight: swap ? box.width : box.height,
  };
};

const toPdfPoint = (frame: PageFrame, point: Point): Point => {
  const { left, bottom, width, height } = frame;
  switch (frame.rotation) {
    case 90:
      return { x: left + point.y * width, y: bottom + point.x * height };
    case 180:
      return {
        x: left + (1 - point.x) * width,
        y: bottom + point.y * height,
      };
    case 270:
      return {
        x: left + (1 - point.y) * width,
        y: bottom + (1 - point.x) * height,
      };
    default:
      return { x: left + point.x * width, y: bottom + (1 - point.y) * height };
  }
};

const toPdfRect = (frame: PageFrame, a: Point, b: Point) => {
  const first = toPdfPoint(frame, a);
  const second = toPdfPoint(frame, b);
  return {
    x: Math.min(first.x, second.x),
    y: Math.min(first.y, second.y),
    width: Math.abs(first.x - second.x),
    height: Math.abs(first.y - second.y),
  };
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

// Word-wraps text the same way the preview's comment box does.
const wrapText = (
  value: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
) => {
  const lines: string[] = [];
  const fits = (candidate: string) =>
    font.widthOfTextAtSize(candidate, size) <= maxWidth;

  for (const paragraph of value.split(/\r?\n/)) {
    let line = "";
    for (const word of paragraph.split(" ")) {
      const candidate = line ? `${line} ${word}` : word;
      if (fits(candidate)) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      let rest = word;
      while (rest && !fits(rest)) {
        let cut = Math.max(1, rest.length - 1);
        while (cut > 1 && !fits(rest.slice(0, cut))) cut -= 1;
        lines.push(rest.slice(0, cut));
        rest = rest.slice(cut);
      }
      line = rest;
    }
    lines.push(line);
  }
  return lines;
};

const ResumeEditorPage = () => {
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const strokeRef = useRef<DrawingAnnotation | null>(null);
  const shapeRef = useRef<ShapeAnnotation | null>(null);
  const annotationIdRef = useRef(0);
  const inkColorRef = useRef(DEFAULT_INK_COLOR);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageWidth, setPageWidth] = useState(780);
  const [annotations, setAnnotations] = useState<Record<number, Annotation[]>>(
    {},
  );
  const [currentStroke, setCurrentStroke] = useState<DrawingAnnotation | null>(
    null,
  );
  const [currentShape, setCurrentShape] = useState<ShapeAnnotation | null>(
    null,
  );
  const [tool, setTool] = useState<
    "text" | "draw" | "replace" | "shape" | "highlight" | "comment"
  >("text");
  const [text, setText] = useState("");
  const [color, setColor] = useState(DEFAULT_INK_COLOR);
  const [fontFamily, setFontFamily] = useState<FontFamily>("Helvetica");
  const [fontSize, setFontSize] = useState(12);
  const [customFonts, setCustomFonts] = useState<CustomFont[]>([]);
  const [shapeType, setShapeType] =
    useState<ShapeAnnotation["shape"]>("rectangle");
  const [detectedTextStyle, setDetectedTextStyle] =
    useState<DetectedTextStyle | null>(null);
  // Displayed page size in PDF points (rotation already applied).
  const [pageSize, setPageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [pendingReplacement, setPendingReplacement] =
    useState<PendingReplacement | null>(null);
  const [pendingTextPosition, setPendingTextPosition] = useState<Point | null>(
    null,
  );
  const [replacementText, setReplacementText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Screen pixels per PDF point, and the displayed page height.
  const pxPerPt = pageWidth / (pageSize?.width ?? DEFAULT_PAGE_WIDTH_PT);
  const pageHeight = pageSize
    ? (pageWidth * pageSize.height) / pageSize.width
    : pageWidth * 1.3;
  const pageHeightPt = pageHeight / pxPerPt;
  const allFamilies: FontFamily[] = [
    ...standardFamilies,
    ...customFonts.map((font) => font.name),
  ];

  // ---- Font helpers (they depend on the loaded custom fonts) ----
  const findCustomFont = (family: FontFamily) =>
    customFonts.find((font) => font.name === family);

  const getCssFontFamily = (family: FontFamily) => {
    const custom = findCustomFont(family);
    if (custom) return `"${custom.cssFamily}", sans-serif`;
    if (family === "Times Roman") return '"Times New Roman", serif';
    if (family === "Courier") return '"Courier New", monospace';
    return "Helvetica, Arial, sans-serif";
  };

  const getBaselineRatio = (family: FontFamily) =>
    findCustomFont(family)?.baselineRatio ??
    (isStandardFamily(family) ? STANDARD_BASELINE_RATIO[family] : 0.95);

  const getUnsupportedCharacters = (family: FontFamily, value: string) => {
    const custom = findCustomFont(family);
    const missing = new Set<string>();
    for (const char of value) {
      const codePoint = char.codePointAt(0) as number;
      if (LINE_BREAKS.has(codePoint)) continue;
      const supported = custom
        ? custom.parsed.hasGlyphForCodePoint(codePoint)
        : isWinAnsiCodePoint(codePoint);
      if (!supported) missing.add(char);
    }
    return Array.from(missing);
  };

  // Picks a font that can actually display the text. If the chosen font
  // can't, falls back to the Unicode font, and tells the user.
  const resolveFontFamily = (family: FontFamily, value: string) => {
    const missing = getUnsupportedCharacters(family, value);
    if (missing.length === 0) return family;

    const unicodeFont = findCustomFont(UNICODE_FONT_NAME);
    if (
      unicodeFont &&
      family !== UNICODE_FONT_NAME &&
      getUnsupportedCharacters(UNICODE_FONT_NAME, value).length === 0
    ) {
      setNotice(
        `${family} can't show ${missing.join(" ")}, so this text uses ${UNICODE_FONT_NAME} instead.`,
      );
      return UNICODE_FONT_NAME;
    }
    setNotice(
      `${family} can't show ${missing.join(" ")}. Upload a font (TTF/OTF) that includes these characters, or the PDF download will fail.`,
    );
    return family;
  };

  const warnAboutComplexScripts = (value: string) => {
    if (COMPLEX_SCRIPT.test(value)) {
      setNotice(
        "Heads up: scripts like Telugu, Hindi, Tamil or Arabic need letter shaping, which PDF export doesn't support. Combined letters may look broken in the downloaded PDF.",
      );
    }
  };

  const registerCustomFont = async (
    bytes: Uint8Array,
    requestedName: string,
  ) => {
    const parsed = fontkit.create(bytes) as unknown as ParsedFont;
    if (
      !parsed?.unitsPerEm ||
      typeof parsed.hasGlyphForCodePoint !== "function"
    ) {
      throw new Error("Unsupported font file");
    }
    const name = isStandardFamily(requestedName)
      ? `${requestedName} (uploaded)`
      : requestedName;
    const ascent = parsed.ascent / parsed.unitsPerEm;
    const descent = Math.abs(parsed.descent) / parsed.unitsPerEm;
    const baselineRatio = (LINE_HEIGHT - (ascent + descent)) / 2 + ascent;
    const cssFamily = `resume-editor-${name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

    // Register the same font with the browser so the preview matches the PDF.
    const face = new FontFace(cssFamily, bytes.slice().buffer);
    await face.load();
    document.fonts.add(face);

    const font: CustomFont = { name, cssFamily, bytes, parsed, baselineRatio };
    setCustomFonts((previous) => [
      ...previous.filter((existing) => existing.name !== name),
      font,
    ]);
    return font;
  };

  // Load the Unicode fallback font once.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch(UNICODE_FONT_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (!cancelled) await registerCustomFont(bytes, UNICODE_FONT_NAME);
      } catch (fontError) {
        console.warn(
          `Unicode font not loaded from ${UNICODE_FONT_URL}. Symbols like ₹ will need an uploaded font.`,
          fontError,
        );
      }
    })();
    return () => {
      cancelled = true;
    };
    // registerCustomFont only uses state setters, so running once is correct.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFontUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!/\.(ttf|otf)$/i.test(file.name)) {
      setError("Choose a .ttf or .otf font file.");
      return;
    }
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const font = await registerCustomFont(
        bytes,
        file.name.replace(/\.(ttf|otf)$/i, ""),
      );
      setFontFamily(font.name);
      setError("");
      setNotice(`Font "${font.name}" is ready to use.`);
    } catch (fontError) {
      console.error("Could not load font:", fontError);
      setError("This font file could not be loaded. Try a different TTF/OTF.");
    }
  };

  const createAnnotationId = () => {
    annotationIdRef.current += 1;
    return annotationIdRef.current;
  };

  // pdf.js may transfer (detach) the buffer it is given, so hand it a copy
  // and keep the original bytes intact for the download step.
  const pdfFile = useMemo(
    () => (pdfBytes ? { data: pdfBytes } : null),
    [pdfBytes],
  );
  const pageAnnotations = annotations[currentPage] ?? [];
  const toolInstructions = {
    text: "Click the PDF where you want your text, then type at that spot.",
    draw: "Draw freehand on the PDF. Release to finish a stroke.",
    replace: "Click text to edit it, or click a blank area to add text.",
    shape: "Choose a shape, then drag it onto the PDF.",
    highlight: "Select text on the page, then highlight that selection.",
    comment: "Enter a comment, then click where you want the note.",
  }[tool];

  useEffect(() => {
    const element = previewRef.current;
    if (!element || !pdfBytes) return;

    const updateWidth = () => {
      setPageWidth(Math.min(780, Math.max(200, element.clientWidth)));
    };
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, [pdfBytes]);

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    if (
      !file.name.toLowerCase().endsWith(".pdf") &&
      file.type !== "application/pdf"
    ) {
      setError("Choose a PDF file to continue.");
      return;
    }

    setIsLoading(true);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      await PDFDocument.load(bytes);
      setPdfBytes(bytes);
      setFileName(file.name);
      setPageCount(0);
      setCurrentPage(1);
      setAnnotations({});
      setCurrentStroke(null);
      setCurrentShape(null);
      setPageSize(null);
      setPendingReplacement(null);
      setPendingTextPosition(null);
      setDetectedTextStyle(null);
    } catch (uploadError) {
      console.error("Could not open uploaded PDF:", uploadError);
      setError(
        "This PDF could not be opened. It may be damaged or password protected.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const activateTool = (nextTool: typeof tool) => {
    // Highlight uses yellow; restore the previous ink color when leaving it.
    if (nextTool === "highlight" && tool !== "highlight") {
      inkColorRef.current = color;
      setColor("#ffeb3b");
    } else if (nextTool !== "highlight" && tool === "highlight") {
      setColor(inkColorRef.current);
    }
    setTool(nextTool);
    if (nextTool !== "replace") setPendingReplacement(null);
    setPendingTextPosition(null);
    setDetectedTextStyle(null);
  };

  const handlePageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (tool === "text") {
      setPendingReplacement(null);
      setPendingTextPosition(getPagePoint(event));
      setText("");
      return;
    }
    const value = normalizeText(text.trim());
    if (tool !== "comment" || !value) return;
    warnAboutComplexScripts(value);
    const point = getPagePoint(event);
    const annotation: CommentAnnotation = {
      kind: "comment",
      id: createAnnotationId(),
      ...point,
      text: value,
      color,
      fontFamily: resolveFontFamily(fontFamily, value),
      fontSize,
    };
    setAnnotations((previous) => ({
      ...previous,
      [currentPage]: [...(previous[currentPage] ?? []), annotation],
    }));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (tool !== "draw" && tool !== "shape") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (tool === "shape") {
      const point = getPagePoint(event);
      const shape: ShapeAnnotation = {
        kind: "shape",
        id: createAnnotationId(),
        shape: shapeType,
        start: point,
        end: point,
        color,
      };
      shapeRef.current = shape;
      setCurrentShape(shape);
      return;
    }

    const stroke: DrawingAnnotation = {
      kind: "drawing",
      id: createAnnotationId(),
      points: [getPagePoint(event)],
      color,
    };
    strokeRef.current = stroke;
    setCurrentStroke(stroke);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (tool === "shape" && shapeRef.current) {
      const point = getPagePoint(event);
      const shape = { ...shapeRef.current, end: point };
      shapeRef.current = shape;
      setCurrentShape(shape);
      return;
    }
    if (tool !== "draw" || !strokeRef.current) return;
    const point = getPagePoint(event);
    const stroke = {
      ...strokeRef.current,
      points: [...strokeRef.current.points, point],
    };
    strokeRef.current = stroke;
    setCurrentStroke(stroke);
  };

  const handlePointerUp = () => {
    if (shapeRef.current) {
      const shape = shapeRef.current;
      shapeRef.current = null;
      setCurrentShape(null);
      if (shape.start.x === shape.end.x && shape.start.y === shape.end.y)
        return;
      setAnnotations((previous) => ({
        ...previous,
        [currentPage]: [...(previous[currentPage] ?? []), shape],
      }));
      return;
    }

    const stroke = strokeRef.current;
    strokeRef.current = null;
    setCurrentStroke(null);
    if (!stroke || stroke.points.length < 2) return;
    setAnnotations((previous) => ({
      ...previous,
      [currentPage]: [...(previous[currentPage] ?? []), stroke],
    }));
  };

  const undoLastAnnotation = () => {
    setAnnotations((previous) => ({
      ...previous,
      [currentPage]: (previous[currentPage] ?? []).slice(0, -1),
    }));
  };

  const captureSelectedText = () => {
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    const pageElement = pageRef.current;
    const pageBounds = pageElement?.getBoundingClientRect();
    const selectedText = selection?.toString().trim();

    if (
      !range ||
      !pageElement ||
      !pageBounds ||
      !pageBounds.width ||
      !pageBounds.height ||
      !selectedText ||
      !pageElement.contains(range.commonAncestorContainer)
    ) {
      setError("Select text on the current PDF page before capturing it.");
      return;
    }

    const masks = getMaskRectangles(
      Array.from(range.getClientRects()),
      pageBounds,
    );

    if (masks.length === 0) {
      setError("The selected text is not visible on the current PDF page.");
      return;
    }

    setError("");
    if (tool === "highlight") {
      const annotation: HighlightAnnotation = {
        kind: "highlight",
        id: createAnnotationId(),
        masks,
        color,
      };
      setAnnotations((previous) => ({
        ...previous,
        [currentPage]: [...(previous[currentPage] ?? []), annotation],
      }));
      selection?.removeAllRanges();
      return;
    }

    const selectionNode = range.startContainer;
    const selectionElement =
      selectionNode instanceof HTMLElement
        ? selectionNode
        : selectionNode.parentElement;
    const selectedTextElement = selectionElement?.closest<HTMLElement>(
      ".react-pdf__Page__textContent span[role='presentation']",
    );
    if (selectedTextElement) {
      updateTextStyleFromElement(selectedTextElement, true);
    }

    setPendingTextPosition(null);
    setPendingReplacement({ originalText: selectedText, masks });
    setReplacementText(selectedText);
    selection?.removeAllRanges();
  };

  const handleEditPageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (tool !== "replace") return;
    const selection = window.getSelection();
    if (selection?.toString().trim()) {
      captureSelectedText();
      return;
    }

    const target = event.target;
    const textElement =
      target instanceof HTMLElement
        ? target.closest<HTMLElement>(
            ".react-pdf__Page__textContent span[role='presentation']",
          )
        : null;
    const pageBounds = pageRef.current?.getBoundingClientRect();
    const originalText = textElement?.textContent?.trim();

    if (textElement && originalText && pageBounds) {
      const masks = getMaskRectangles(
        Array.from(textElement.getClientRects()),
        pageBounds,
      );
      if (masks.length > 0) {
        updateTextStyleFromElement(textElement, true);
        setPendingTextPosition(null);
        setPendingReplacement({ originalText, masks });
        setReplacementText(originalText);
        return;
      }
    }

    setPendingReplacement(null);
    setPendingTextPosition(getPagePoint(event));
    setText("");
  };

  const updateTextStyleFromElement = (
    textElement: HTMLElement,
    preserveTextColor = false,
  ) => {
    const style = window.getComputedStyle(textElement);
    const name = style.fontFamily.replace(/['"]/g, "").split(",")[0].trim();
    const rawSize = Number.parseFloat(style.fontSize);
    const size = Number.isFinite(rawSize)
      ? Math.min(72, Math.max(4, Math.round((rawSize / pxPerPt) * 10) / 10))
      : fontSize;
    const normalizedName = name.toLowerCase();
    // If the user uploaded a font with this name, prefer it.
    const uploaded = customFonts.find(
      (font) =>
        font.name.toLowerCase() === normalizedName ||
        font.parsed.familyName?.toLowerCase() === normalizedName,
    );
    // pdf.js text layers usually report generic names (sans-serif, serif,
    // monospace), so map those too.
    const family: FontFamily | undefined = uploaded
      ? uploaded.name
      : normalizedName.includes("times") ||
          (normalizedName.includes("serif") && !normalizedName.includes("sans"))
        ? "Times Roman"
        : normalizedName.includes("courier") || normalizedName.includes("mono")
          ? "Courier"
          : normalizedName.includes("helvetica") ||
              normalizedName.includes("arial") ||
              normalizedName.includes("sans")
            ? "Helvetica"
            : undefined;

    setDetectedTextStyle((current) =>
      current?.name === name &&
      current.size === size &&
      current.family === family
        ? current
        : { name, size, family },
    );
    if (fontSize !== size) setFontSize(size);
    if (family && fontFamily !== family) setFontFamily(family);
    if (preserveTextColor) {
      const textColor = getHexColor(style.color);
      if (textColor && color !== textColor) setColor(textColor);
    }
  };

  const handlePdfTextHover = (event: PointerEvent<HTMLDivElement>) => {
    if (tool !== "replace" || pendingReplacement || pendingTextPosition) return;
    const target = event.target;
    const textElement =
      target instanceof HTMLElement
        ? target.closest<HTMLElement>(
            ".react-pdf__Page__textContent span[role='presentation']",
          )
        : null;
    if (!textElement?.textContent?.trim()) {
      setDetectedTextStyle(null);
      return;
    }
    updateTextStyleFromElement(textElement);
  };

  const handlePagePointerLeave = () => setDetectedTextStyle(null);

  const applyTextReplacement = () => {
    if (!pendingReplacement) return;
    const value = normalizeText(replacementText);
    warnAboutComplexScripts(value);
    const firstMask = pendingReplacement.masks[0];
    const annotation: ReplacementAnnotation = {
      kind: "replacement",
      id: createAnnotationId(),
      x: firstMask.x,
      // Put the new text on the original text's baseline.
      y: firstMask.y + firstMask.height * PDF_TEXT_BASELINE_RATIO,
      text: value,
      color,
      fontFamily: resolveFontFamily(fontFamily, value),
      fontSize,
      masks: pendingReplacement.masks,
    };
    setAnnotations((previous) => ({
      ...previous,
      [currentPage]: [...(previous[currentPage] ?? []), annotation],
    }));
    setPendingReplacement(null);
    setPendingTextPosition(null);
  };

  const applyTextAtPosition = () => {
    const value = normalizeText(text.replace(/\s+$/, ""));
    if (!pendingTextPosition || !value.trim()) return;
    warnAboutComplexScripts(value);
    const family = resolveFontFamily(fontFamily, value);
    const annotation: TextAnnotation = {
      kind: "text",
      id: createAnnotationId(),
      x: pendingTextPosition.x,
      // The click marks the top of the typing line; store where its baseline is.
      y:
        pendingTextPosition.y +
        (getBaselineRatio(family) * fontSize) / pageHeightPt,
      text: value,
      color,
      fontFamily: family,
      fontSize,
    };
    setAnnotations((previous) => ({
      ...previous,
      [currentPage]: [...(previous[currentPage] ?? []), annotation],
    }));
    setPendingTextPosition(null);
    setText("");
  };

  const handleDownload = async () => {
    if (!pdfBytes) return;
    setError("");
    setIsDownloading(true);
    try {
      const pdf = await PDFDocument.load(pdfBytes);
      pdf.registerFontkit(fontkit);
      const embeddedFonts = new Map<FontFamily, PDFFont>();

      // Embeds the font once and checks every character can be drawn.
      const getFontFor = async (family: FontFamily, value: string) => {
        const missing = getUnsupportedCharacters(family, value);
        if (missing.length > 0) {
          throw new ExportError(
            `"${value.slice(0, 40)}" uses ${missing.join(" ")}, which ${family} can't show. Edit that text with ${UNICODE_FONT_NAME} or an uploaded font that has these characters.`,
          );
        }
        const cached = embeddedFonts.get(family);
        if (cached) return cached;

        let font: PDFFont;
        if (isStandardFamily(family)) {
          font = await pdf.embedFont(pdfFonts[family]);
        } else {
          const custom = findCustomFont(family);
          if (!custom) {
            throw new ExportError(
              `The font "${family}" is no longer loaded. Upload it again and retry.`,
            );
          }
          // subset: false avoids pdf-lib subsetting bugs that garble some fonts.
          font = await pdf.embedFont(custom.bytes, { subset: false });
        }
        embeddedFonts.set(family, font);
        return font;
      };

      const pages = pdf.getPages();

      for (const [pageNumber, pageAnnotations] of Object.entries(annotations)) {
        const page = pages[Number(pageNumber) - 1];
        if (!page) continue;
        const frame = getPageFrame(page);
        const rotate = degrees(frame.rotation);
        const maskToRect = (mask: MaskRectangle, padPt = 0) => {
          const padX = padPt / frame.displayWidth;
          const padY = padPt / frame.displayHeight;
          return toPdfRect(
            frame,
            { x: clamp01(mask.x - padX), y: clamp01(mask.y - padY) },
            {
              x: clamp01(mask.x + mask.width + padX),
              y: clamp01(mask.y + mask.height + padY),
            },
          );
        };

        for (const annotation of pageAnnotations) {
          if (annotation.kind === "drawing") {
            const pdfColor = getPdfColor(annotation.color);
            for (let index = 1; index < annotation.points.length; index += 1) {
              page.drawLine({
                start: toPdfPoint(frame, annotation.points[index - 1]),
                end: toPdfPoint(frame, annotation.points[index]),
                thickness: DRAW_THICKNESS_PT,
                color: pdfColor,
                lineCap: LineCapStyle.Round,
              });
            }
            continue;
          }

          if (annotation.kind === "shape") {
            const pdfColor = getPdfColor(annotation.color);
            if (annotation.shape === "line") {
              page.drawLine({
                start: toPdfPoint(frame, annotation.start),
                end: toPdfPoint(frame, annotation.end),
                thickness: SHAPE_THICKNESS_PT,
                color: pdfColor,
              });
              continue;
            }
            const rect = toPdfRect(frame, annotation.start, annotation.end);
            if (annotation.shape === "ellipse") {
              page.drawEllipse({
                x: rect.x + rect.width / 2,
                y: rect.y + rect.height / 2,
                xScale: Math.max(rect.width / 2, 0.5),
                yScale: Math.max(rect.height / 2, 0.5),
                borderColor: pdfColor,
                borderWidth: SHAPE_THICKNESS_PT,
              });
            } else {
              page.drawRectangle({
                ...rect,
                borderColor: pdfColor,
                borderWidth: SHAPE_THICKNESS_PT,
              });
            }
            continue;
          }

          if (annotation.kind === "highlight") {
            const pdfColor = getPdfColor(annotation.color);
            for (const mask of annotation.masks) {
              page.drawRectangle({
                ...maskToRect(mask),
                color: pdfColor,
                opacity: 0.35,
              });
            }
            continue;
          }

          const size = annotation.fontSize;
          const pdfColor = getPdfColor(annotation.color);
          const baselineRatio = getBaselineRatio(annotation.fontFamily);

          if (annotation.kind === "comment") {
            const font = await getFontFor(
              annotation.fontFamily,
              annotation.text,
            );
            const toNormalized = (xPt: number, yPt: number): Point => ({
              x: xPt / frame.displayWidth,
              y: yPt / frame.displayHeight,
            });
            const leftPt = annotation.x * frame.displayWidth;
            const topPt = annotation.y * frame.displayHeight;
            const boxWidthPt =
              Math.min(COMMENT_WIDTH_RATIO, 1 - annotation.x) *
              frame.displayWidth;
            const lineHeightPt = size * LINE_HEIGHT;
            const lines = wrapText(
              annotation.text,
              font,
              size,
              Math.max(1, boxWidthPt - COMMENT_PADDING_PT * 2),
            );
            const boxHeightPt = Math.min(
              lines.length * lineHeightPt + COMMENT_PADDING_PT * 2,
              frame.displayHeight - topPt,
            );
            page.drawRectangle({
              ...toPdfRect(
                frame,
                toNormalized(leftPt, topPt),
                toNormalized(leftPt + boxWidthPt, topPt + boxHeightPt),
              ),
              color: rgb(1, 0.949, 0.702),
              borderColor: rgb(0.82, 0.678, 0.282),
              borderWidth: 1,
            });
            lines.forEach((line, index) => {
              if (!line) return;
              const origin = toPdfPoint(
                frame,
                toNormalized(
                  leftPt + COMMENT_PADDING_PT,
                  topPt +
                    COMMENT_PADDING_PT +
                    index * lineHeightPt +
                    baselineRatio * size,
                ),
              );
              page.drawText(line, {
                ...origin,
                size,
                font,
                color: pdfColor,
                rotate,
              });
            });
            continue;
          }

          if (annotation.kind === "replacement") {
            for (const mask of annotation.masks) {
              page.drawRectangle({
                ...maskToRect(mask, REPLACEMENT_PADDING_PT),
                color: rgb(1, 1, 1),
              });
            }
          }

          if (annotation.text) {
            const font = await getFontFor(
              annotation.fontFamily,
              annotation.text,
            );
            // annotation.y is the baseline, which is exactly what drawText expects.
            const origin = toPdfPoint(frame, {
              x: annotation.x,
              y: annotation.y,
            });
            page.drawText(annotation.text, {
              ...origin,
              size,
              font,
              color: pdfColor,
              lineHeight: size * LINE_HEIGHT,
              rotate,
            });
          }
        }
      }

      const editedBytes = await pdf.save();
      const downloadBytes = new ArrayBuffer(editedBytes.byteLength);
      new Uint8Array(downloadBytes).set(editedBytes);
      const blob = new Blob([downloadBytes], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${fileName.replace(/\.pdf$/i, "") || "resume"}-edited.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (downloadError) {
      console.error("Could not download edited PDF:", downloadError);
      setError(
        downloadError instanceof ExportError
          ? downloadError.message
          : "The edited PDF could not be created. Please try again.",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const renderedAnnotations: Annotation[] = [
    ...pageAnnotations,
    ...(currentStroke ? [currentStroke] : []),
    ...(currentShape ? [currentShape] : []),
  ];
  const firstPendingMask = pendingReplacement?.masks[0];
  const inlineEditAnchor = firstPendingMask ?? pendingTextPosition;
  const inlineEditorWidth = Math.min(320, pageWidth);
  const inlineEditorLeft = inlineEditAnchor
    ? Math.max(
        0,
        Math.min(inlineEditAnchor.x * pageWidth, pageWidth - inlineEditorWidth),
      )
    : 0;
  const inlineEditorTop = inlineEditAnchor
    ? Math.max(0, Math.min(inlineEditAnchor.y * pageHeight, pageHeight - 130))
    : 0;
  const addTextLeft = pendingTextPosition
    ? pendingTextPosition.x * pageWidth
    : 0;
  const addTextTop = pendingTextPosition
    ? pendingTextPosition.y * pageHeight
    : 0;
  const addTextWidth = Math.max(40, pageWidth - addTextLeft);

  const resetPageState = () => {
    setPendingReplacement(null);
    setPendingTextPosition(null);
    setPageSize(null);
    setDetectedTextStyle(null);
    setCurrentStroke(null);
    setCurrentShape(null);
    strokeRef.current = null;
    shapeRef.current = null;
  };

  return (
    <Box sx={{ minHeight: "100vh", py: { xs: 2, sm: 4 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: { sm: "center" }, mb: 3 }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{ alignSelf: "flex-start" }}
          >
            Back
          </Button>
          <Box sx={{ flex: 1 }}>
            <Typography component="h1" variant="h4">
              Edit your resume PDF
            </Typography>
            <Typography color="text.secondary">
              Add text, replace selected text, or draw on your PDF. Your file
              stays in this browser.
            </Typography>
          </Box>
          {pdfBytes && (
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
              disabled={isDownloading}
              sx={{ alignSelf: { xs: "stretch", sm: "center" } }}
            >
              {isDownloading ? "Preparing PDF..." : "Download PDF"}
            </Button>
          )}
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
            {error}
          </Alert>
        )}
        {notice && (
          <Alert severity="info" sx={{ mb: 2 }} onClose={() => setNotice("")}>
            {notice}
          </Alert>
        )}

        {!pdfBytes ? (
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 3, sm: 6 },
              minHeight: 340,
              display: "grid",
              placeItems: "center",
              textAlign: "center",
            }}
          >
            <Stack spacing={2} sx={{ alignItems: "center" }}>
              <UploadFileIcon color="primary" sx={{ fontSize: 52 }} />
              <Typography variant="h5">Upload your resume</Typography>
              <Typography color="text.secondary">
                Choose a PDF from your device to preview and annotate.
              </Typography>
              <Button
                component="label"
                variant="contained"
                startIcon={<UploadFileIcon />}
                disabled={isLoading}
              >
                {isLoading ? "Opening PDF..." : "Choose PDF"}
                <input
                  hidden
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleUpload}
                />
              </Button>
            </Stack>
          </Paper>
        ) : (
          <Stack spacing={2}>
            <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                sx={{ alignItems: { md: "center" } }}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700 }} noWrap title={fileName}>
                    {fileName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {toolInstructions}
                  </Typography>
                </Box>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ flexWrap: "wrap", rowGap: 1 }}
                >
                  <Button
                    variant={tool === "text" ? "contained" : "outlined"}
                    startIcon={<TextFieldsIcon />}
                    onClick={() => activateTool("text")}
                  >
                    Add text
                  </Button>
                  <Button
                    variant={tool === "draw" ? "contained" : "outlined"}
                    startIcon={<DrawIcon />}
                    onClick={() => activateTool("draw")}
                  >
                    Draw
                  </Button>
                  <Button
                    variant={tool === "shape" ? "contained" : "outlined"}
                    startIcon={<CropSquareIcon />}
                    onClick={() => activateTool("shape")}
                  >
                    Shapes
                  </Button>
                  <Button
                    variant={tool === "highlight" ? "contained" : "outlined"}
                    startIcon={<HighlightIcon />}
                    onClick={() => activateTool("highlight")}
                  >
                    Highlight
                  </Button>
                  <Button
                    variant={tool === "comment" ? "contained" : "outlined"}
                    onClick={() => activateTool("comment")}
                  >
                    Comment
                  </Button>
                  <Button
                    variant={tool === "replace" ? "contained" : "outlined"}
                    onClick={() => activateTool("replace")}
                  >
                    Edit text
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<UndoIcon />}
                    onClick={undoLastAnnotation}
                    disabled={pageAnnotations.length === 0}
                  >
                    Undo
                  </Button>
                  <Button component="label" variant="outlined">
                    Replace PDF
                    <input
                      hidden
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handleUpload}
                    />
                  </Button>
                </Stack>
              </Stack>
              {tool === "replace" && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  Replacements cover the original text visually, but that
                  original text may remain searchable in the PDF.
                </Alert>
              )}
              {tool === "text" && !pendingTextPosition && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Click anywhere on the PDF to place your typing cursor. Your
                  text will appear at that location as you type.
                </Alert>
              )}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ mt: 2, alignItems: { sm: "center" }, flexWrap: "wrap" }}
              >
                {tool === "comment" && (
                  <TextField
                    label="Comment text"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    size="small"
                    fullWidth
                    slotProps={{ htmlInput: { maxLength: 300 } }}
                  />
                )}
                {tool === "replace" && (
                  <Stack spacing={1} sx={{ flex: 1 }}>
                    <Button
                      variant="outlined"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={captureSelectedText}
                    >
                      Select text and start editing
                    </Button>
                    {pendingReplacement && (
                      <Typography variant="caption" color="text.secondary">
                        Editing “{pendingReplacement.originalText}” directly on
                        the page. Enter text in the selected area.
                      </Typography>
                    )}
                    {detectedTextStyle && (
                      <Typography variant="caption" color="text.secondary">
                        PDF font: {detectedTextStyle.name} ·{" "}
                        {detectedTextStyle.size} pt
                        {!detectedTextStyle.family &&
                          " (choose the closest family, or upload the font)"}
                      </Typography>
                    )}
                    {!detectedTextStyle && (
                      <Typography variant="caption" color="text.secondary">
                        Click text to edit it. Hover over text to detect its
                        font and size.
                      </Typography>
                    )}
                  </Stack>
                )}
                {tool === "highlight" && (
                  <Button
                    variant="outlined"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={captureSelectedText}
                  >
                    Highlight selected text
                  </Button>
                )}
                {tool === "shape" && (
                  <TextField
                    select
                    label="Shape"
                    value={shapeType}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (
                        value === "rectangle" ||
                        value === "ellipse" ||
                        value === "line"
                      ) {
                        setShapeType(value);
                      }
                    }}
                    size="small"
                    sx={{ minWidth: 140 }}
                  >
                    <MenuItem value="rectangle">Rectangle</MenuItem>
                    <MenuItem value="ellipse">Ellipse</MenuItem>
                    <MenuItem value="line">Line</MenuItem>
                  </TextField>
                )}
                {(tool === "text" ||
                  tool === "replace" ||
                  tool === "comment") && (
                  <>
                    <TextField
                      select
                      label="Font family"
                      value={fontFamily}
                      onChange={(event) => {
                        const selectedFamily = allFamilies.find(
                          (family) => family === event.target.value,
                        );
                        if (selectedFamily) setFontFamily(selectedFamily);
                      }}
                      size="small"
                      sx={{ minWidth: 170 }}
                    >
                      {allFamilies.map((family) => (
                        <MenuItem
                          key={family}
                          value={family}
                          sx={{ fontFamily: getCssFontFamily(family) }}
                        >
                          {family}
                        </MenuItem>
                      ))}
                    </TextField>
                    <Button
                      component="label"
                      variant="outlined"
                      size="small"
                      startIcon={<FontDownloadIcon />}
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      Upload font
                      <input
                        hidden
                        type="file"
                        accept=".ttf,.otf,font/ttf,font/otf"
                        onChange={handleFontUpload}
                      />
                    </Button>
                    <TextField
                      label="Font size (pt)"
                      type="number"
                      value={fontSize}
                      onChange={(event) =>
                        setFontSize(
                          Math.min(
                            72,
                            Math.max(4, Number(event.target.value) || 4),
                          ),
                        )
                      }
                      size="small"
                      slotProps={{
                        htmlInput: { min: 4, max: 72, step: 1 },
                      }}
                      sx={{ width: 130 }}
                    />
                  </>
                )}
                <Stack>
                  <Typography variant="body2">Ink color</Typography>
                  <input
                    aria-label="Annotation color"
                    type="color"
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                    style={{
                      width: 42,
                      height: 38,
                      padding: 2,
                      border: "1px solid #d5ddd7",
                      borderRadius: 6,
                      background: "white",
                      cursor: "pointer",
                    }}
                  />
                </Stack>
              </Stack>
            </Paper>

            <Paper
              variant="outlined"
              sx={{
                p: { xs: 1.5, sm: 3 },
                bgcolor: "#e9eeea",
                overflow: "auto",
              }}
            >
              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: "center", alignItems: "center", mb: 2 }}
              >
                <Button
                  disabled={currentPage <= 1}
                  onClick={() => {
                    resetPageState();
                    setCurrentPage((page) => page - 1);
                  }}
                >
                  Previous
                </Button>
                <Typography variant="body2">
                  Page {currentPage} of {pageCount || "…"}
                </Typography>
                <Button
                  disabled={currentPage >= pageCount}
                  onClick={() => {
                    resetPageState();
                    setCurrentPage((page) => page + 1);
                  }}
                >
                  Next
                </Button>
              </Stack>
              <Box
                ref={previewRef}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <Box
                  ref={pageRef}
                  onClick={handleEditPageClick}
                  onPointerMove={handlePdfTextHover}
                  onPointerLeave={handlePagePointerLeave}
                  sx={{
                    position: "relative",
                    width: pageWidth,
                    height: pageHeight,
                    flex: "0 0 auto",
                    lineHeight: 0,
                    boxShadow: 3,
                  }}
                >
                  <Document
                    file={pdfFile}
                    onLoadSuccess={({ numPages }) => setPageCount(numPages)}
                    onLoadError={(loadError) => {
                      console.error(
                        "Could not render uploaded PDF:",
                        loadError,
                      );
                      setError(
                        "This PDF could not be displayed in the preview.",
                      );
                    }}
                    loading={
                      <Typography sx={{ p: 4 }}>Loading PDF…</Typography>
                    }
                  >
                    <Page
                      pageNumber={currentPage}
                      width={pageWidth}
                      renderAnnotationLayer={false}
                      onLoadSuccess={(page) => {
                        // Viewport size includes the page's /Rotate value.
                        const viewport = page.getViewport({ scale: 1 });
                        setPageSize({
                          width: viewport.width,
                          height: viewport.height,
                        });
                      }}
                    />
                  </Document>
                  <Box
                    aria-label={`Annotation area for page ${currentPage}`}
                    onClick={handlePageClick}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      pointerEvents:
                        tool === "replace" || tool === "highlight"
                          ? "none"
                          : "auto",
                      cursor:
                        tool === "draw" || tool === "shape"
                          ? "crosshair"
                          : tool === "text" ||
                              tool === "replace" ||
                              tool === "highlight"
                            ? "text"
                            : "default",
                      touchAction: "none",
                    }}
                  >
                    <svg
                      viewBox="0 0 1000 1000"
                      preserveAspectRatio="none"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        pointerEvents: "none",
                        overflow: "visible",
                      }}
                    >
                      {renderedAnnotations.map((annotation) => {
                        if (annotation.kind === "shape") {
                          const left = Math.min(
                            annotation.start.x,
                            annotation.end.x,
                          );
                          const right = Math.max(
                            annotation.start.x,
                            annotation.end.x,
                          );
                          const top = Math.min(
                            annotation.start.y,
                            annotation.end.y,
                          );
                          const bottom = Math.max(
                            annotation.start.y,
                            annotation.end.y,
                          );
                          const strokeProps = {
                            stroke: annotation.color,
                            strokeWidth: SHAPE_THICKNESS_PT * pxPerPt,
                            vectorEffect: "non-scaling-stroke" as const,
                          };
                          if (annotation.shape === "line") {
                            return (
                              <line
                                key={annotation.id}
                                x1={annotation.start.x * 1000}
                                y1={annotation.start.y * 1000}
                                x2={annotation.end.x * 1000}
                                y2={annotation.end.y * 1000}
                                {...strokeProps}
                              />
                            );
                          }
                          if (annotation.shape === "ellipse") {
                            return (
                              <ellipse
                                key={annotation.id}
                                cx={((left + right) / 2) * 1000}
                                cy={((top + bottom) / 2) * 1000}
                                rx={((right - left) / 2) * 1000}
                                ry={((bottom - top) / 2) * 1000}
                                fill="none"
                                {...strokeProps}
                              />
                            );
                          }
                          return (
                            <rect
                              key={annotation.id}
                              x={left * 1000}
                              y={top * 1000}
                              width={(right - left) * 1000}
                              height={(bottom - top) * 1000}
                              fill="none"
                              {...strokeProps}
                            />
                          );
                        }
                        if (annotation.kind !== "drawing") return null;
                        return (
                          <polyline
                            key={annotation.id}
                            points={annotation.points
                              .map(
                                (point) =>
                                  `${point.x * 1000},${point.y * 1000}`,
                              )
                              .join(" ")}
                            fill="none"
                            stroke={annotation.color}
                            strokeWidth={DRAW_THICKNESS_PT * pxPerPt}
                            vectorEffect="non-scaling-stroke"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        );
                      })}
                    </svg>
                    {renderedAnnotations.flatMap((annotation) =>
                      annotation.kind === "replacement" ||
                      annotation.kind === "highlight"
                        ? annotation.masks.map((mask, index) => (
                            <Box
                              key={`${annotation.id}-mask-${index}`}
                              sx={{
                                position: "absolute",
                                left: `${mask.x * 100}%`,
                                top: `${mask.y * 100}%`,
                                width: `${mask.width * 100}%`,
                                height: `${mask.height * 100}%`,
                                bgcolor:
                                  annotation.kind === "replacement"
                                    ? "white"
                                    : annotation.color,
                                opacity:
                                  annotation.kind === "highlight" ? 0.35 : 1,
                                zIndex: 1,
                                pointerEvents: "none",
                              }}
                            />
                          ))
                        : [],
                    )}
                    {tool === "replace" &&
                      pendingReplacement?.masks.map((mask, index) => (
                        <Box
                          key={`pending-mask-${index}`}
                          sx={{
                            position: "absolute",
                            left: `${mask.x * 100}%`,
                            top: `${mask.y * 100}%`,
                            width: `${mask.width * 100}%`,
                            height: `${mask.height * 100}%`,
                            bgcolor: "white",
                            zIndex: 1,
                            pointerEvents: "none",
                          }}
                        />
                      ))}
                    {renderedAnnotations.map((annotation) => {
                      if (annotation.kind === "comment") {
                        return (
                          <Box
                            key={annotation.id}
                            sx={{
                              position: "absolute",
                              left: `${annotation.x * 100}%`,
                              top: `${annotation.y * 100}%`,
                              width: `${Math.min(COMMENT_WIDTH_RATIO, 1 - annotation.x) * 100}%`,
                              boxSizing: "border-box",
                              p: `${COMMENT_PADDING_PT * pxPerPt}px`,
                              bgcolor: "#fff2b3",
                              border: "1px solid #d1ad48",
                              color: annotation.color,
                              fontFamily: getCssFontFamily(
                                annotation.fontFamily,
                              ),
                              fontSize: annotation.fontSize * pxPerPt,
                              lineHeight: LINE_HEIGHT,
                              whiteSpace: "pre-wrap",
                              overflowWrap: "anywhere",
                              zIndex: 2,
                              pointerEvents: "none",
                            }}
                          >
                            {annotation.text}
                          </Box>
                        );
                      }
                      if (
                        annotation.kind === "text" ||
                        annotation.kind === "replacement"
                      ) {
                        const fontPx = annotation.fontSize * pxPerPt;
                        return (
                          <Box
                            key={annotation.id}
                            sx={{
                              position: "absolute",
                              left: `${annotation.x * 100}%`,
                              // y is the baseline; shift up so the baseline lands there.
                              top: `calc(${annotation.y * 100}% - ${getBaselineRatio(annotation.fontFamily) * fontPx}px)`,
                              color: annotation.color,
                              fontFamily: getCssFontFamily(
                                annotation.fontFamily,
                              ),
                              fontSize: fontPx,
                              lineHeight: LINE_HEIGHT,
                              // The PDF does not wrap lines, so the preview must not either.
                              whiteSpace: "pre",
                              zIndex: 2,
                              pointerEvents: "none",
                            }}
                          >
                            {annotation.text}
                          </Box>
                        );
                      }
                      return null;
                    })}
                    {tool === "text" && pendingTextPosition && (
                      <Box
                        onClick={(event) => event.stopPropagation()}
                        onPointerDown={(event) => event.stopPropagation()}
                        sx={{
                          position: "absolute",
                          left: addTextLeft,
                          top: addTextTop,
                          width: addTextWidth,
                          zIndex: 4,
                          pointerEvents: "auto",
                        }}
                      >
                        <TextField
                          autoFocus
                          variant="standard"
                          value={text}
                          onChange={(event) => setText(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" && event.ctrlKey) {
                              event.preventDefault();
                              applyTextAtPosition();
                            } else if (event.key === "Escape") {
                              setPendingTextPosition(null);
                              setText("");
                            }
                          }}
                          multiline
                          minRows={1}
                          fullWidth
                          slotProps={{ htmlInput: { maxLength: 300 } }}
                          sx={{
                            "& .MuiInput-root:before, & .MuiInput-root:after": {
                              display: "none",
                            },
                            "& .MuiInputBase-root": { padding: 0 },
                            "& .MuiInputBase-input": {
                              padding: 0,
                              color,
                              fontFamily: getCssFontFamily(fontFamily),
                              fontSize: fontSize * pxPerPt,
                              lineHeight: LINE_HEIGHT,
                              whiteSpace: "pre",
                              overflow: "hidden",
                              backgroundColor: "transparent",
                              resize: "none",
                            },
                          }}
                        />
                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{
                            mt: 0.5,
                            width: "max-content",
                            bgcolor: "background.paper",
                            borderRadius: 1,
                            boxShadow: 1,
                            lineHeight: 1.5,
                          }}
                        >
                          <Button
                            size="small"
                            onClick={applyTextAtPosition}
                            disabled={!text.trim()}
                          >
                            Done
                          </Button>
                          <Button
                            size="small"
                            onClick={() => {
                              setPendingTextPosition(null);
                              setText("");
                            }}
                          >
                            Cancel
                          </Button>
                        </Stack>
                      </Box>
                    )}
                    {tool === "replace" &&
                      inlineEditAnchor &&
                      (pendingReplacement || pendingTextPosition) && (
                        <Paper
                          elevation={6}
                          onClick={(event) => event.stopPropagation()}
                          sx={{
                            position: "absolute",
                            left: inlineEditorLeft,
                            top: inlineEditorTop,
                            width: inlineEditorWidth,
                            maxWidth: "100%",
                            p: 1,
                            zIndex: 4,
                            pointerEvents: "auto",
                            lineHeight: 1.4,
                          }}
                        >
                          <TextField
                            autoFocus
                            label={
                              pendingReplacement
                                ? "Edit selected text"
                                : "Add text"
                            }
                            value={pendingReplacement ? replacementText : text}
                            onChange={(event) => {
                              if (pendingReplacement) {
                                setReplacementText(event.target.value);
                              } else {
                                setText(event.target.value);
                              }
                            }}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" && event.ctrlKey) {
                                event.preventDefault();
                                if (pendingReplacement) {
                                  applyTextReplacement();
                                } else {
                                  applyTextAtPosition();
                                }
                              } else if (event.key === "Escape") {
                                setPendingReplacement(null);
                                setPendingTextPosition(null);
                              }
                            }}
                            size="small"
                            multiline
                            minRows={2}
                            fullWidth
                            slotProps={{ htmlInput: { maxLength: 300 } }}
                            sx={{
                              "& .MuiInputBase-input": {
                                fontFamily: getCssFontFamily(fontFamily),
                                fontSize: fontSize * pxPerPt,
                              },
                            }}
                          />
                          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={
                                pendingReplacement
                                  ? applyTextReplacement
                                  : applyTextAtPosition
                              }
                            >
                              Apply
                            </Button>
                            <Button
                              size="small"
                              onClick={() => {
                                setPendingReplacement(null);
                                setPendingTextPosition(null);
                                setReplacementText("");
                                setText("");
                              }}
                            >
                              Cancel
                            </Button>
                          </Stack>
                        </Paper>
                      )}
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Stack>
        )}
      </Container>
    </Box>
  );
};

export default ResumeEditorPage;
