  
// import ScrollToTopButton from "@/components/ScrollToTopButton";
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="scroll-smooth">
      <Head />
      <body className="overflow-x-hidden">
        <main className="max-w-[120rem] mx-auto">
        <Main />
        </main>
        <NextScript />
      </body>
    </Html>
  );
}
