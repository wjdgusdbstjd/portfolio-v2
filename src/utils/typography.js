/* ==============================
   TYPOGRAPHY DESIGN
============================== */

export const typographyDesign = {
  first: {
    text: "Kim",
    font: 'italic 400 100px "Bodoni Moda", Georgia, serif',
    size: 0.19,
    y: -0.52,
    maxWidth: 0.65,
  },

  second: {
    text: "JUNGHYUN",
    font: '700 100px "Space Grotesk", sans-serif',
    size: 0.125,
    y: 0.58,
    maxWidth: 0.86,
  },
};


/* ==============================
   DRAW TYPOGRAPHY
============================== */

export function drawTypography(
  ctx,
  width,
  height,
  text = ["KIM", "JUNGHYUN"]
) {
  ctx.save();

  ctx.fillStyle = "#f5f5f0";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const isName =
    text[0] === "KIM" &&
    text[1] === "JUNGHYUN";

  /* 01. 메인 이름 타이포그래피 */

  if (isName) {
    const unit = Math.min(
      width,
      height * 1.8
    );

    const items = [
      typographyDesign.first,
      typographyDesign.second,
    ];

    items.forEach((item) => {
      let fontSize = unit * item.size;

      ctx.font = item.font.replace(
        "100px",
        `${fontSize}px`
      );

      const measuredWidth =
        ctx.measureText(item.text).width;

      const limit = width * item.maxWidth;

      if (measuredWidth > limit) {
        fontSize *= limit / measuredWidth;
      }

      ctx.font = item.font.replace(
        "100px",
        `${fontSize}px`
      );

      ctx.fillText(
        item.text,
        width / 2,
        height / 2 + unit * 0.15 * item.y
      );
    });
  }

  /* 02. 최종 메시지 타이포그래피 */

  else {
    let fontSize = Math.min(
      width * 0.125,
      height * 0.25
    );

    ctx.font =
      `700 ${fontSize}px "Space Grotesk", sans-serif`;

    const maxTextWidth = Math.max(
      ...text.map(
        (line) => ctx.measureText(line).width
      )
    );

    if (maxTextWidth > width * 0.86) {
      fontSize *=
        (width * 0.86) / maxTextWidth;
    }

    ctx.font =
      `700 ${fontSize}px "Space Grotesk", sans-serif`;

    text.forEach((line, index) => {
      ctx.fillText(
        line,
        width / 2,
        height / 2 +
          (index - (text.length - 1) / 2) *
            fontSize * 0.96
      );
    });
  }

  ctx.restore();
}


/* ==============================
   FONT LOADING
============================== */

export async function loadTypographyFonts() {
  await Promise.allSettled([
    document.fonts.load(
      'italic 400 100px "Bodoni Moda"'
    ),

    document.fonts.load(
      '700 100px "Space Grotesk"'
    ),
  ]);

  await document.fonts.ready;
}