
// ─── PACKAGES SCREEN ──────────────────────────────────────
function PackagesScreen({ t, onBack }) {
  return (
    <View style={S.screen}>
      <View style={S.innerHeader}>
        <TouchableOpacity style={S.backBtn} onPress={onBack}>‹</TouchableOpacity>
        <View style={S.innerTitle}>{t("pkg.title")}</View>
        <View style={S.innerSub}>{t("pkg.sub")}</View>
      </View>
      <View style={S.innerBody}>
        {PACKAGES.map((pkg, i) => (
          <View key={i} style={S.pkgCard}>
            <View style={S.pkgHead}>
              <Text style={S.pkgEmoji}>{pkg.emoji}</Text>
              <Text style={S.pkgName}>{t(pkg.nameKey)}</Text>
              <Text style={S.pkgBadge}>{t("badge.free")}</Text>
            </View>
            <View style={S.pkgItems}>
              {pkg.items.map(ik => (
                <View key={ik} style={S.pkgItem}>
                  <Text style={S.pkgCheck}>✓</Text>
                  <Text>{t(ik)}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}