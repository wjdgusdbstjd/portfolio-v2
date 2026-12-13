import { useLayoutEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";
import NomeroPage from "./pages/nomero/NomeroPage";
import HaraPage from "./pages/hara/HaraPage";
import MyunghwarangPage from "./pages/myunghwarang/MyunghwarangPage";
import CotePage from "./pages/cote/CotePage";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function MainPage() {
  const navigate = useNavigate();

  return (
    <>
      <HomePage />
      <AboutPage
        onEnterWork={() => navigate("/work")}
      />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />

      <Routes>

  <Route path="/" element={<MainPage />} />

  <Route path="/work" element={<WorkPage />} />

  <Route
    path="/work/nomero"
    element={<NomeroPage />}
        />
        

        <Route
  path="/work/hara"
  element={<HaraPage />}
        />
        
        <Route
  path="/work/myunghwarang"
  element={<MyunghwarangPage />}
/>

  <Route
    path="/work/:projectId"
    element={<ProjectPage />}
        />
        

        <Route path="/work/cote" element={<CotePage />} />

</Routes>
    </HashRouter>
  );
}

export default App;