

function Slide0({ t }) {
  const [y, setY] = useState(0);
  useEffect(() => {
    let dir = -1, pos = 0, id = setInterval(() => {
      pos += dir * 0.08;
      if (pos <= -6) dir = 1;
      if (pos >= 0)  dir = -1;
      setY(pos);
    }, 16);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={S.slide}>
      <div style={{ ...S.slideIcon, transform:`translateY(${y}px)`, transition:"none" }}>🏥</div>
      <div style={S.slideTag}>{t("slide0.tag")}</div>
      <div style={S.slideH1}>
        {t("slide0.h1a")}{" "}
        <span style={S.slideH1Accent}>{t("slide0.h1b")}</span>
        {t("slide0.h1c") ? " " + t("slide0.h1c") : ""}
      </div>
      <p style={S.slideP}>{t("slide0.p")}</p>
    </div>
  );
}

function Slide1({ t }) {
  const chips = ["chip.preventive","chip.maternal","chip.curative","chip.mental","chip.family","chip.emergency"];
  return (
    <div style={S.slide}>
      <div style={S.slideIcon}>💊</div>
      <div style={S.slideTag}>{t("slide1.tag")}</div>
      <div style={S.slideH1}>
        {t("slide1.h1a")}{" "}
        <span style={S.slideH1Accent}>{t("slide1.h1b")}</span>
        {" "}{t("slide1.h1c")}
      </div>
      <p style={S.slideP}>{t("slide1.p")}</p>
      <div style={S.chipsWrap}>
        {chips.map(k => <div key={k} style={S.chip}>{t(k)}</div>)}
      </div>
    </div>
  );
}

function Slide2({ t }) {
  return (
    <div style={S.slide}>
      <div style={S.slideIcon}>📍</div>
      <div style={S.slideTag}>{t("slide2.tag")}</div>
      <div style={S.slideH1}>
        {t("slide2.h1a")}{" "}
        <span style={S.slideH1Accent}>{t("slide2.h1b")}</span>
      </div>
      <p style={S.slideP}>{t("slide2.p")}</p>
      <div style={S.statRow}>
        {[
          { num:"150",  key:"stat.districts" },
          { num:"350+", key:"stat.points"    },
          { num:"80%",  key:"stat.coverage"  },
        ].map(s => (
          <div key={s.key} style={S.statBox}>
            <div style={S.statNum}>{s.num}</div>
            <div style={S.statLabel}>{t(s.key)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default function OnboardingScreen({ lang, t, onDone }) {
  const [slide, setSlide] = useState(0);
  const total = 3;

  const goSlide = (n) => setSlide(Math.max(0, Math.min(total - 1, n)));
  const isLast = slide === total - 1;

  const slides = [
    <Slide0 key={0} t={t} />,
    <Slide1 key={1} t={t} />,
    <Slide2 key={2} t={t} />,
  ];

  return (
    <div style={{ ...S.screen, ...S.onboardBg }}>
      {/* slide track */}
      <div style={S.slideOuter}>
        <div style={{ ...S.slidesTrack, transform:`translateX(-${slide * 390}px)` }}>
          {slides}
        </div>
      </div>

      {/* footer */}
      <div style={S.onboardFoot}>
        <button style={S.btnSkip} onClick={onDone}>{t("btn.skip")}</button>
        <div style={S.dotsWrap}>
          {[0,1,2].map(i => (
            <div key={i} style={{ ...S.dot, ...(i === slide ? S.dotActive : {}) }} onClick={() => goSlide(i)} />
          ))}
        </div>
        <button
          style={{ ...S.btnNext, ...(isLast ? S.btnStart : {}) }}
          onClick={() => isLast ? onDone() : goSlide(slide + 1)}
        >
          {isLast ? t("btn.start") : t("btn.next")}
        </button>
      </div>
    </div>
  );
}