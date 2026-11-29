import { createTopicGuide } from "./createTopicGuide";

export const week1Guide = createTopicGuide({
  week: 1,
  title: "HTML Foundations",
  topics: [
    "Document structure and semantic elements",
    "Headings, paragraphs, lists, and links",
    "Images and descriptive alt text",
    "Forms and native input types",
    "Accessible labels and page landmarks",
  ],
  theory:
    "HTML gives a web page its meaning and structure. Semantic elements such as main, nav, header, and article describe the purpose of their content, helping browsers, search engines, and assistive technology interpret the page. Use native links, buttons, and form controls so keyboard and screen-reader behavior works by default.",
  keyPoints: [
    "Use one clear h1 and nest headings in a logical order.",
    "Every form control needs a programmatically associated label.",
    "Provide useful alt text for informative images; use empty alt text for decorative images.",
  ],
  code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My learning journal</title>
  </head>
  <body>
    <header><h1>My learning journal</h1></header>
    <main>
      <article>
        <h2>Week one</h2>
        <p>Today I learned semantic HTML.</p>
        <a href="/lessons">Browse lessons</a>
      </article>
    </main>
  </body>
</html>`,
  quiz: {
    question: "Which element should contain the main, unique content of a page?",
    options: [
      "<section>",
      "<main>",
      "<footer>",
      "<aside>",
    ],
    correctIndex: 1,
    explanation:
      "The main element identifies the page's primary content and should normally appear once.",
  },
});
