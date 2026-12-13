import { useState, useEffect, useRef } from "react";
import NomeroPromoInteraction from "./NomeroPromoInteraction";


const websiteUrl =
  "https://wjdgusdbstjd.github.io/Nomero/";

const approaches = [
  {
    number: "01",
    title: "Storytelling",
    description:
      "브랜드의 문제 인식부터 해결 방향까지 단계적으로 전달",
  },
  {
    number: "02",
    title: "Visual Hierarchy",
    description:
      "핵심 메시지와 제품 비주얼의 시각적 우선순위 설계",
  },
  {
    number: "03",
    title: "Purposeful Interaction",
    description:
      "콘텐츠의 역할에 따라 서로 다른 움직임과 반응 적용",
  },
];

const interactions = [
  {
    number: "01",
    label: "DATA VISUALIZATION",
    title: "데이터를 ‘읽는 것’에서 ‘따라가며 이해하는 것’으로",
    description:
      "그래프와 데이터를 순차적으로 노출해 브랜드의 문제를 쉽게 이해하도록 했습니다.",
    image: "promo-interaction-01.gif",
  },
  {
    number: "02",
    label: "MESSAGE DELIVERY",
    title: "핵심 메시지를 순서대로 강조",
    description:
      "문장을 순차적으로 노출해 브랜드 핵심 메시지와 가치를 단계적으로 전달하도록 설계했습니다.",
    image: "promo-interaction-02.gif",
  },
  {
    number: "03",
    label: "SERVICE FLOW",
    title: "서비스의 단계적 구조를 시각화",
    description:
      "이미지와 정보를 순차적으로 노출해 서비스의 기능과 흐름을 쉽게 이해하도록 설계했습니다.",
    image: "promo-interaction-03.gif",
  },
];

const base = import.meta.env.BASE_URL;

function NomeroPromoWeb() {
  const [isExploring, setIsExploring] = useState(false);

  const previewRef = useRef(null);

  // 프리뷰 영역 밖으로 스크롤하면 체험 모드 종료

  useEffect(() => {
    const preview = previewRef.current;

    if (!preview) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setIsExploring(false);
        }
      },
      {
        threshold: 0,
      }
    );

    observer.observe(preview);

    return () => observer.disconnect();

  }, []);


  return (
    <section className="nomero-v2-promo">

      {/* 챕터 정보 */}

      <div className="nomero-v2-section-label">

        <span>04 / PROMOTIONAL WEB</span>

        <span>NOMERO — 2026</span>

      </div>


      {/* 타이틀 및 설명 */}

      <div className="nomero-promo-heading">

        <h2>Promotional Web.</h2>

        <div className="nomero-promo-description">

          <h3>
            브랜드의 메시지를 하나의 디지털 경험으로 연결하다.
          </h3>

          <p>
            NOMERO의 브랜드 콘텐츠 목적에 맞춰
            인터랙션을 설계하고, 시각적 움직임으로
            정보 전달과 탐색을 도와 브랜드 경험으로
            연결했습니다.
          </p>

        </div>

      </div>


      {/* 실제 웹사이트 프리뷰 */}

      <div
        className="nomero-promo-preview"
        ref={previewRef}
      >

        <div
          className={`nomero-promo-browser ${
            isExploring ? "is-exploring" : ""
          }`}
        >

          {/* 브라우저 상단 */}

          <div className="nomero-promo-browser-bar">

            <div
              className="nomero-browser-dots"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <div className="nomero-browser-address">
              wjdgusdbstjd.github.io/Nomero/
            </div>

            <a
              className="nomero-browser-external"
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="프로모션 웹사이트 새 탭에서 열기"
            >
              ↗
            </a>

          </div>


          {/* iframe 영역 */}

          <div className="nomero-promo-browser-content">

            <iframe
              src={websiteUrl}
              title="NOMERO Promotional Website"
              loading="lazy"
              tabIndex={isExploring ? 0 : -1}
            />


            {/* 기본 상태에서 내부 스크롤 차단 */}

            {!isExploring && (

              <div className="nomero-promo-explore-overlay">

                <button
                  type="button"
                  className="nomero-explore-button"
                  onClick={() => setIsExploring(true)}
                >

                  <span>Click to Explore</span>

                  <span>↗</span>

                </button>

              </div>

            )}

          </div>

        </div>


        {/* 프리뷰 하단 컨트롤 */}

        <div className="nomero-promo-controls">

          <div className="nomero-promo-mode">

            {isExploring ? (

              <button
                type="button"
                className="nomero-exit-button"
                onClick={() => setIsExploring(false)}
              >
                <span>●</span>
                Exit Explore Mode
              </button>

            ) : (

              <span>
                Click to interact with the website.
              </span>

            )}

          </div>

          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website ↗
          </a>

        </div>

      </div>


      {/* KEY APPROACH */}

      <div className="nomero-promo-approaches">

        <span className="nomero-identity-label">
          KEY APPROACH
        </span>

        <div className="nomero-promo-approach-grid">

          {approaches.map((approach) => (

            <article
              className="nomero-promo-approach"
              key={approach.number}
            >

              <span>{approach.number}</span>

              <h3>{approach.title}</h3>

              <p>{approach.description}</p>

            </article>

          ))}

        </div>

      </div>



          
          {/* INTERACTION DESIGN */}
<NomeroPromoInteraction />

    </section>
  );
}

export default NomeroPromoWeb;