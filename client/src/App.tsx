import "@/css/index.css";
import { useEffect, type FC } from "react";
import { useLocation } from "react-router-dom";
import RoutesComponent from "./routes/Routes";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
};

const App: FC = () => (
  <>
    <ScrollToTop />
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>
    <RoutesComponent />
  </>
);

export default App;
