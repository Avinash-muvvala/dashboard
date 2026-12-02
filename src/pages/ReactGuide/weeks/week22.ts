import { createTopicGuide } from "./createTopicGuide";

export const week22Guide = createTopicGuide({
  week: 22,
  title: "Next.js for Production",
  topics: [
    "Next.js introduction",
    "Pages Router versus App Router",
    "Server Components",
    "SSR and SSG",
    "API routes and when to use Next.js",
  ],
  theory:
    "Next.js builds on React with routing, rendering, and server capabilities. Server rendering and static generation can improve initial content delivery, while client components are used for browser interactions. Choose rendering strategies based on data freshness, user interaction, and deployment needs.",
  keyPoints: [
    "Server Components render on the server and cannot use browser-only APIs.",
    "Client Components are needed for state, effects, and event handlers.",
    "Rendering choices affect data freshness, caching, and user experience.",
  ],
  code: `// App Router server component
export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductList products={products} />;
}`,
  quiz: {
    question: "When is a Next.js component required to be a Client Component?",
    options: [
      "When it needs browser-side state, effects, or event handlers",
      "Whenever it renders a heading",
      "Whenever it fetches data on the server",
      "When it uses a CSS class",
    ],
    correctIndex: 0,
    explanation:
      "Client Components support browser interactions such as state, effects, and event handlers.",
  },
});
