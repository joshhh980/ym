import { S } from "@/config";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

function Slide0({ t }) {
  const [y, setY] = useState(0);
  useEffect(() => {
    let dir = -1, pos = 0, id = setInterval(() => {
      pos += dir * 0.08;
      if (pos <= -6) dir = 1;
      if (pos >= 0) dir = -1;
      setY(pos);
    }, 16);
    return () => clearInterval(id);
  }, []);
  return (
    <View style={S.slide}>
      <View style={{ ...S.slideIcon, transform: `translateY(${y}px)`, transition: "none" }}>🏥</View>
      <View style={S.slideTag}>{t("slide0.tag")}</View>
      <View style={S.slideH1}>
        {t("slide0.h1a")}{" "}
        <Text style={S.slideH1Accent}>{t("slide0.h1b")}</Text>
        {t("slide0.h1c") ? " " + t("slide0.h1c") : ""}
      </View>
      <Text style={S.slideP}>{t("slide0.p")}</Text>
    </View>
  );
}

function Slide1({ t }) {
  const chips = ["chip.preventive", "chip.maternal", "chip.curative", "chip.mental", "chip.family", "chip.emergency"];
  return (
    <View style={S.slide}>
      <View style={S.slideIcon}>💊</View>
      <View style={S.slideTag}>{t("slide1.tag")}</View>
      <View style={S.slideH1}>
        {t("slide1.h1a")}{" "}
        <Text style={S.slideH1Accent}>{t("slide1.h1b")}</Text>
        {" "}{t("slide1.h1c")}
      </View>
      <Text style={S.slideP}>{t("slide1.p")}</Text>
      <View style={S.chipsWrap}>
        {chips.map(k => <View key={k} style={S.chip}>{t(k)}</View>)}
      </View>
    </View>
  );
}

function Slide2({ t }) {
  return (
    <View style={S.slide}>
      <View style={S.slideIcon}>📍</View>
      <View style={S.slideTag}>{t("slide2.tag")}</View>
      <View style={S.slideH1}>
        {t("slide2.h1a")}{" "}
        <Text style={S.slideH1Accent}>{t("slide2.h1b")}</Text>
      </View>
      <Text style={S.slideP}>{t("slide2.p")}</Text>
      <View style={S.statRow}>
        {[
          { num: "150", key: "stat.districts" },
          { num: "350+", key: "stat.points" },
          { num: "80%", key: "stat.coverage" },
        ].map(s => (
          <View key={s.key} style={S.statBox}>
            <View style={S.statNum}>{s.num}</View>
            <View style={S.statLabel}>{t(s.key)}</View>
          </View>
        ))}
      </View>
    </View>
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
    <View style={{ ...S.screen, ...S.onboardBg }}>
      {/* slide track */}
      <View style={S.slideOuter}>
        <View style={{ ...S.slidesTrack, transform: `translateX(-${slide * 390}px)` }}>
          {slides}
        </View>
      </View>

      {/* footer */}
      <View style={S.onboardFoot}>
        <TouchableOpacity style={S.btnSkip} onPress={onDone}>{t("btn.skip")}</TouchableOpacity>
        <View style={S.dotsWrap}>
          {[0, 1, 2].map(i => (
            <View key={i} style={{ ...S.dot, ...(i === slide ? S.dotActive : {}) }} onPress={() => goSlide(i)} />
          ))}
        </View>
        <TouchableOpacity
          style={{ ...S.btnNext, ...(isLast ? S.btnStart : {}) }}
          onPress={() => isLast ? onDone() : goSlide(slide + 1)}
        >
          {isLast ? t("btn.start") : t("btn.next")}
        </TouchableOpacity>
      </View>
    </View>
  );
}