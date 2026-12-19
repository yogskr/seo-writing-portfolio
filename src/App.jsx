import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";

import { BottomNav } from "./components/navigation/BottomNav";
import { TopBar } from "./components/navigation/TopBar";
import { Home } from "./pages/Home";
import { pageMeta } from "./data";

// Home loads with the main bundle; the other pages load as separate chunks.
// The loaders are kept so the chunks can be prefetched once the app is idle.
const pageLoaders = {
  work: () => import("./pages/Work").then((m) => ({ default: m.Work })),
  resume: () => import("./pages/Resume").then((m) => ({ default: m.Resume })),
  contact: () =>
    import("./pages/Contact").then((m) => ({ default: m.Contact })),
};
const Work = lazy(pageLoaders.work);
const Resume = lazy(pageLoaders.resume);
const Contact = lazy(pageLoaders.contact);

// Route configuration
const routes = [
  { path: "/", element: <Home /> },
  { path: "/work", element: <Work /> },
  { path: "/resume", element: <Resume /> },
  { path: "/contact", element: <Contact /> },
];

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: -10,
  },
  in: {
    opacity: 1,
    y: 0,
  },
  out: {
    opacity: 0,
    y: 10,
  },
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5,
};

const MotionDiv = motion.div;

function MainContent() {
  const location = useLocation();

  useEffect(() => {
    // Delay scroll to start after AnimatePresence animation begins
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 500);

    // Cancel a pending scroll if the user navigates again before it fires
    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <main id="main">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {routes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <MotionDiv
                  key={location.pathname}
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <Suspense fallback={null}>{route.element}</Suspense>
                </MotionDiv>
              }
            />
          ))}
        </Routes>
      </AnimatePresence>
    </main>
  );
}

function AppContent() {
  const location = useLocation();

  // Update the existing meta description in index.html for the current route
  // (rendering a new <meta> would add a second tag instead of replacing it)
  useEffect(() => {
    const { description } = pageMeta[location.pathname] ?? pageMeta["/"];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [location.pathname]);

  return (
    <div className="mx-auto min-h-svh max-w-7xl px-3 pt-3 pb-[calc(6rem+env(safe-area-inset-bottom))] md:px-6 md:pt-5 md:pb-10">
      <a
        href="#main"
        className="button sr-only bg-frost text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>
      <TopBar />
      <MainContent />
      <BottomNav />
    </div>
  );
}

export default function App() {
  // Scroll to top on initial app load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Prefetch the lazy page chunks when the browser is idle, so navigating
  // to them later does not wait on a network request
  useEffect(() => {
    const prefetch = () =>
      Object.values(pageLoaders).forEach((load) => load().catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetch);
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 2000);
    return () => clearTimeout(id);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppContent />
      </Router>
    </MotionConfig>
  );
}
