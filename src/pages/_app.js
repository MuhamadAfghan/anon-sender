import "../styles/globals.css";
import { NextUIProvider } from "@nextui-org/react";
import NextTopLoader from "nextjs-toploader";
// import { Toaster } from "@/components/ui/sonner";
// import ScrollToTopButton from "@/components/ScrollToTopButton";

export default function App({ Component, pageProps }) {
  return (
    <NextUIProvider>
      <NextTopLoader
        color="#D92CFF"
        initialPosition={0.08}
        crawlSpeed={200}
        height={3}
        crawl={true}
        showSpinner={false}
        easing="ease"
        speed={200}
        shadow="0 0 10px #D92CFF,0 0 5px #D92CFF"
      />
      <Component {...pageProps} />
    </NextUIProvider>
  );
}
