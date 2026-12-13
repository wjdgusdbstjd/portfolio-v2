import { useRef, useState, useLayoutEffect, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NomeroBrandApproach from "./NomeroBrandApproach";
import NomeroBrandInteraction from "./NomeroBrandInteraction";
import "./NomeroBrandWeb.css";

gsap.registerPlugin(ScrollTrigger);

// 실제 브랜드 웹사이트 주소로 변경
const BRAND_WEB_URL = "https://wjdgusdbstjd.github.io/nomero-brand-web/";


const BRAND_WEB_PAGES = [
  {
    id: "home",
    label: "Home",
    url: BRAND_WEB_URL,
  },
  {
    id: "shop",
    label: "Shop",
    url: `${BRAND_WEB_URL}#/shop`,
  },
  {
    id: "product",
    label: "Product Detail",
    url: `${BRAND_WEB_URL}#/shop/sweet-berry`,
  },
  {
    id: "magazine",
    label: "Magazine",
    url: `${BRAND_WEB_URL}#/magazine`,
  },
];



function NomeroBrandWeb() {
  const sectionRef = useRef(null);
  const previewRef = useRef(null);

    const [isExploring, setIsExploring] = useState(false);
    
    const [activePage, setActivePage] = useState("home");

const currentPage = BRAND_WEB_PAGES.find(
  (page) => page.id === activePage
);

const handlePageChange = (pageId) => {
  setActivePage(pageId);
  setIsExploring(false);
};

  // 타이포그래피 마스킹 등장
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".nbw-heading-line span",
          {
            yPercent: 110,
          },
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".nbw-heading",
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 웹사이트 프리뷰 영역이 화면에서 벗어나면
  // 내부 스크롤 비활성화
  useEffect(() => {
    if (!previewRef.current) return;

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

    observer.observe(previewRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="nbw-section"
      ref={sectionRef}
    >

      {/* 챕터 제목 */}

      <div className="nomero-v2-section-label">
        <span>05 / BRAND WEB</span>
        <span>NOMERO — 2026</span>
      </div>

      {/* 브랜드 웹 소개 */}

      <div className="nbw-intro">

        <h2 className="nbw-heading">

          <div className="nbw-heading-line">
            <span>From a choice</span>
          </div>

          <div className="nbw-heading-line nbw-accent">
            <span>to a lifestyle.</span>
          </div>

        </h2>

        <div className="nbw-description">

          <h3>
            한 끼의 선택에서,
            <br />
            라이프스타일의 발견으로.
          </h3>

          <p>
            하나의 웹 경험으로 연결해 브랜드 스토리를 전달하고,
            자연스럽게 제품을 발견하도록 구성했습니다.
            React와 React Router 기반의 SPA 구조로 페이지를
            구현하고, 공통 내비게이션과 인터랙션을 통해
            연속적인 탐색 경험을 제공했습니다.
          </p>

          <div className="nbw-tech">
            <span>React</span>
            <span>React Router</span>
            <span>GSAP</span>
          </div>

        </div>

      </div>

      {/* 실제 웹사이트 */}

      <div
        className="nbw-preview"
        ref={previewRef}
      >

        <div className="nbw-preview-heading">

          <span>EXPLORE THE WEBSITE</span>

          <span>REACT / SPA</span>

              </div>
              

              {/* 페이지별 탐색 메뉴 */}

<nav
  className="nbw-page-tabs"
  aria-label="Brand website pages"
>

  {BRAND_WEB_PAGES.map((page) => (

    <button
      key={page.id}
      type="button"
      className={`nbw-page-tab ${
        activePage === page.id ? "is-active" : ""
      }`}
      aria-pressed={activePage === page.id}
      onClick={() => handlePageChange(page.id)}
    >
      {page.label}
    </button>

  ))}

              </nav>
              


        {/* 브라우저 프레임 */}

        <div className="nbw-browser">

          <div className="nbw-browser-bar">

            <div
              className="nbw-browser-dots"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <div className="nbw-browser-address">
  {currentPage.url}
</div>

          </div>

          <div
            className={`nbw-browser-content ${
              isExploring ? "is-exploring" : ""
            }`}
          >

            {BRAND_WEB_URL ? (
              <iframe
  key={activePage}
  src={currentPage.url}
  title={`NOMERO — ${currentPage.label}`}
  loading="lazy"
  tabIndex={isExploring ? 0 : -1}
/>
            ) : (
              <div className="nbw-placeholder">
                <strong>nomero.</strong>
                <span>Brand Website</span>
              </div>
            )}

            {!isExploring && BRAND_WEB_URL && (
              <div className="nbw-preview-overlay">

                <button
                  type="button"
                  onClick={() => setIsExploring(true)}
                >
                  Click to explore ↗
                </button>

              </div>
            )}

          </div>

        </div>

        {/* 프리뷰 하단 안내 */}

        <div className="nbw-preview-footer">

          {isExploring ? (
            <button
              type="button"
              className="nbw-exit-button"
              onClick={() => setIsExploring(false)}
            >
              ← Exit interactive preview
            </button>
          ) : (
            <span>
              {BRAND_WEB_URL
                ? "Click to interact with the website"
                : "Website URL not connected"}
            </span>
          )}

          {BRAND_WEB_URL && (
            <a
              href={currentPage.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website ↗
            </a>
          )}

        </div>

          </div>
          


          <NomeroBrandApproach />


          {/* INTERACTION DESIGN */}
          <NomeroBrandInteraction />
          

    </section>
  );
}

export default NomeroBrandWeb;