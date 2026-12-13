import { Link } from "react-router-dom";
import CoteCover from "./CoteCover";
import CoteOverview from "./CoteOverview";
import CoteApproach from "./CoteApproach";
import CoteGraphic from "./CoteGraphic";
import CoteTouchpoint from "./CoteTouchpoint";
import CoteWebDesign from "./CoteWebDesign";
import CoteDigital from "./CoteDigital";
import CoteClosing from "./CoteClosing";


import "./CotePage.css";

function CotePage() {
  return (
    <main className="cote-page">

      {/* COMMON HEADER */}

      <header className="cote-page-header">
        <Link to="/">
          KIM JUNGHYUN
        </Link>

        <Link to="/work">
          ← Back to Works
        </Link>
      </header>

      {/* COVER */}

      <CoteCover />

          
          <CoteOverview />

          <CoteApproach />

          <CoteGraphic />

          <CoteTouchpoint />

          <CoteWebDesign />


          <CoteDigital />


          <CoteClosing />
    </main>
  );
}

export default CotePage;