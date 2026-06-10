import ActionCard from "@/components/ActionCard";
import { StatusDot } from "@/components/StatusDot";
import { S } from "@/config";
import AppContext from "@/contexts/AppContext";
import usePulse from "@/hooks/use-pulse";
import { useContext } from "react";
import { Text, View } from "react-native";

export default function DashboardScreen({ onPackages, onLocations }) {

  const {
    t
  } = useContext(AppContext);

  const pulse = usePulse(1800);

  return (
    <View style={S.screen}>
      {/* Header */}
      <View style={S.dashHeader}>
        <View style={S.dashGreeting}>{t("dash.greeting")}</View>
        <View style={S.dashTitle}>{t("dash.title")}</View>
        <View style={S.dashSub}>{t("dash.subtitle")}</View>
        {/* ECG line */}
        <svg style={{ position: "absolute", bottom: 38, left: 0, right: 0, width: "100%", height: 22, opacity: .4 }} viewBox="0 0 390 22" preserveAspectRatio="none">
          <polyline points="0,11 50,11 70,4 80,18 90,11 130,11 165,11 180,3 195,19 210,11 240,11 270,11 285,5 300,17 315,11 350,11 390,11" stroke={C.greenLight} strokeWidth="1.5" fill="none" />
        </svg>
        <View style={S.dashCurve} />
      </View>

      {/* Body */}
      <View style={S.dashBody}>
        {/* Status banner */}
        <View style={S.statusBanner}>
          <StatusDot />
          <View style={S.statusTxt}>
            <Text style={S.statusBold}>{t("status.active")} — </Text>
            {t("status.msg")}
          </View>
        </View>

        <View style={S.sectionLbl}>{t("section.explore")}</View>
        <View style={S.actionGrid}>
          <ActionCard style={S.cardPkg} iconStyle={S.cardIcon} icon="💊"
            title={t("card.pkg.title")} desc={t("card.pkg.desc")}
            onPress={onPackages} />
          <ActionCard style={S.cardLoc} iconStyle={S.cardIcon} icon="📍"
            title={t("card.loc.title")} desc={t("card.loc.desc")}
            onPress={onLocations} />
          <ActionCard style={{ ...S.actionCard, ...S.cardNhis }} iconStyle={{ ...S.cardIcon, ...S.cardIconNhis }} icon="🪪"
            title={t("card.nhis.title")} desc={t("card.nhis.desc")}
            titleStyle={S.cardTitleNhis} descStyle={S.cardDescNhis}
            arrowStyle={{ color: C.charcoal, opacity: .35 }}
            onPress={() => { }} isNhis />
        </View>

        <View style={S.sectionLbl}>{t("section.stats")}</View>
        <View style={S.quickStats}>
          {[
            { num: "150", key: "qstat.districts" },
            { num: "350+", key: "qstat.points" },
            { num: "2027", key: "qstat.national" },
          ].map(s => (
            <View key={s.key} style={S.qstat}>
              <View style={S.qstatNum}>{s.num}</View>
              <View style={S.qstatLbl}>{t(s.key)}</View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}