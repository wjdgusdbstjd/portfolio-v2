import { Link } from "react-router-dom";

import NomeroCover from "./NomeroCover";
import NomeroOverview from "./NomeroOverview";
import NomeroStrategy from "./NomeroStrategy";
import NomeroIdentity from "./NomeroIdentity";
import NomeroPromoWeb from "./NomeroPromoWeb";
import NomeroBrandWeb from "./NomeroBrandWeb";
import NomeroGoods from "./NomeroGoods";
import NomeroClosing from "./NomeroClosing";


import "../ProjectPage.css";
import "./NomeroPage.css";

function NomeroPage() {
  return (
    <main className="nomero-v2-page">

      {/* 공통 고정 헤더 */}
      <header className="project-cover-header">

        <Link to="/">
          KIM JUNGHYUN
        </Link>

        <Link to="/work">
          ← Back to Works
        </Link>

      </header>

      {/* 00. COVER */}
      <NomeroCover />

      {/* 01. PROJECT OVERVIEW */}
          <NomeroOverview />
          


          {/* 02. BRAND STRATEGY */}
          <NomeroStrategy />
          
          {/* 03. VISUAL IDENTITY */}
          <NomeroIdentity />
          

          {/* 04. PROMOTIONAL WEB */}
          <NomeroPromoWeb />
          
          <NomeroBrandWeb />


          <NomeroGoods />

          <NomeroClosing />

    </main>
  );
}

export default NomeroPage;