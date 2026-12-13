import { Link } from "react-router-dom";
import HaraCover from "./HaraCover";
import HaraOverview from "./HaraOverview";
import HaraConcept from "./HaraConcept";
import HaraStructure from "./HaraStructure";
import HaraDiscover from "./HaraDiscover";
import HaraExperience from "./HaraExperience";
import HaraExplore from "./HaraExplore";
import HaraClosing from "./HaraClosing";
import "./HaraPage.css";

function HaraPage() {
  return (
    <main className="hara-page">

      {/* 공통 내비게이션 */}

      <header className="hara-header">

        <Link to="/">
          KIM JUNGHYUN
        </Link>

        <Link to="/work">
          ← Back to Works
        </Link>

      </header>

      {/* COVER */}

          <HaraCover />
          


          <HaraOverview />



          <HaraConcept />


          <HaraStructure />


          <HaraDiscover />


          <HaraExperience />


          <HaraExplore />


          <HaraClosing />

    </main>
  );
}

export default HaraPage;