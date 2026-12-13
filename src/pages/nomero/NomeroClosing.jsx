import { Link } from "react-router-dom";
import ProjectLinks from "../../components/ProjectLinks";
import { PROJECT_LINKS } from "../../data/projectLinks";


import "./NomeroClosing.css";

function NomeroClosing() {
  return (
    <>

      {/* PROJECT CLOSING */}

      <section className="nc-section">

        <div className="nomero-v2-section-label">
          <span>07 / PROJECT CLOSING</span>
          <span>NOMERO — 2026</span>
        </div>

        <div className="nc-main">

          <h2>
            Beyond the screen.
            <br />
            <em>Into everyday life.</em>
          </h2>

          <p>
            브랜드가 전달하고자 하는 가치를
            다양한 콘텐츠와 사용 경험으로 연결했습니다.
            시각적 일관성과 목적에 맞는 인터랙션을 통해
            디지털 환경에서 일상으로 이어지는
            브랜드 경험을 제안합니다.
          </p>

        </div>

        {/* 프로젝트 기여도 */}

        <div className="nc-information">

          <div className="nc-info-group">

            <span>MY CONTRIBUTION</span>

            <ul>
              <li>
                Brand Goods Planning & Design
              </li>
              <li>
                Promotion & Brand Website
              </li>
              <li>
                App UI Design (Partial)
              </li>
            </ul>

          </div>

          <div className="nc-info-group">

            <span>PROJECT TYPE</span>

            <ul>
              <li>Graduation Project</li>
              <li>Team of 3</li>
            </ul>

          </div>

              </div>
              
              <ProjectLinks
  links={PROJECT_LINKS.nomero}
  color="#C8E35F"
  hoverColor="#191938"
              />
              
              

      </section>

          

      {/* NEXT PROJECT */}

      <section className="nc-next">

        <Link
          to="/work/hara"
          className="nc-next-link"
        >

          <span className="nc-next-label">
            UP NEXT — 02
          </span>

          <div className="nc-next-main">

            <div>
              <h2>HARA KENYA.</h2>

              <p>Interactive Content</p>
            </div>

            <span
              className="nc-next-arrow"
              aria-hidden="true"
            >
              ↗
            </span>

          </div>

        </Link>

        <div className="nc-next-footer">

          <Link to="/work">
            ← Back to Works
          </Link>

          <span>
            KIM JUNGHYUN — PORTFOLIO
          </span>

        </div>

      </section>

    </>
  );
}

export default NomeroClosing;