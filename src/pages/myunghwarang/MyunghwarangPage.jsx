import { Link } from "react-router-dom";
import MyunghwarangCover from "./MyunghwarangCover";
import MyunghwarangOverview from "./MyunghwarangOverview";
import MyunghwarangStrategy from "./MyunghwarangStrategy";
import MyunghwarangVoices from "./MyunghwarangVoices";
import MyunghwarangKids from "./MyunghwarangKids";
import MyunghwarangParents from "./MyunghwarangParents";
import MyunghwarangContent from "./MyunghwarangContent";
import MyunghwarangWorkbook from "./MyunghwarangWorkbook";
import MyunghwarangClosing from "./MyunghwarangClosing";

import "./MyunghwarangPage.css";

function MyunghwarangPage() {
  return (
    <main className="myunghwarang-page">

      {/* 공통 내비게이션 */}

      <header className="myunghwarang-header">

        <Link to="/">
          KIM JUNGHYUN
        </Link>

        <Link to="/work">
          ← Back to Works
        </Link>

      </header>

      {/* COVER */}

      <MyunghwarangCover />

          
          <MyunghwarangOverview />


          
          <MyunghwarangStrategy />


          <MyunghwarangVoices />


          <MyunghwarangKids />


          <MyunghwarangParents />

          <MyunghwarangContent />


          <MyunghwarangWorkbook />

          <MyunghwarangClosing />


    </main>
  );
}

export default MyunghwarangPage;