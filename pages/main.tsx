/**
 * Static entry for GitHub Pages (or any static host).
 * GitHub Pages can't run the server routes, so pages use hash links instead:
 *   /#event-haldi  → the Haldi video page
 *   /#services     → a section of the home page
 */
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles.css";
import { Index } from "../src/routes/index";
import { EventPage } from "../src/components/site/EventPage";

const slugOf = () => (location.hash.startsWith("#event-") ? location.hash.slice(7) : null);

function App() {
  const [slug, setSlug] = useState(slugOf());
  useEffect(() => {
    const onHash = () => {
      const next = slugOf();
      setSlug(next);
      requestAnimationFrame(() => {
        if (next) window.scrollTo(0, 0);
        else document.getElementById(location.hash.slice(1))?.scrollIntoView();
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return slug ? <EventPage key={slug} slug={slug} /> : <Index />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
