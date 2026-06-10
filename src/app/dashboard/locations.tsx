
// ─── LOCATIONS SCREEN ─────────────────────────────────────
function LocationsScreen({ t, onBack }) {
  const [filter, setFilter] = useState("all");
  const filters = [
    { key:"all",    label:"filter.all"    },
    { key:"chps",   label:"filter.chps"   },
    { key:"health", label:"filter.health" },
    { key:"poly",   label:"filter.poly"   },
    { key:"mobile", label:"filter.mobile" },
  ];
  const iconStyles = { chps:S.locIconChps, health:S.locIconHealth, poly:S.locIconPoly, mobile:S.locIconMobile };
  const visible = LOCATIONS.filter(l => filter === "all" || l.type === filter);

  return (
    <View style={S.screen}>
      <View style={{ ...S.innerHeader, ...S.innerHeaderLoc }}>
        <TouchableOpacity style={S.backBtn} onPress={onBack}>‹</TouchableOpacity>
        <View style={S.innerTitle}>{t("loc.title")}</View>
        <View style={S.innerSub}>{t("loc.sub")}</View>
      </View>
      <View style={S.innerBody}>
        {/* Map placeholder with ping animation */}
        <MapPlaceholder t={t} />

        {/* Filters */}
        <View style={{ ...S.filterRow, msOverflowStyle:"none", scrollbarWidth:"none" }}>
          {filters.map(f => (
            <TouchableOpacity
              key={f.key}
              style={{ ...S.filterChip, ...(filter === f.key ? S.filterActive : {}) }}
              onPress={() => setFilter(f.key)}
            >{t(f.label)}</TouchableOpacity>
          ))}
        </View>

        {/* Location cards */}
        {visible.map(loc => (
          <View key={loc.id} style={S.locCard}>
            <View style={{ ...S.locIconWrap, ...iconStyles[loc.type] }}>{loc.emoji}</View>
            <View style={S.locInfo}>
              <View style={S.locName}>{loc.name}</View>
              <View style={S.locType}>{t(loc.typeKey)}</View>
              <View style={S.locAddress}>{loc.address}</View>
              <Text style={{ ...S.locOpen, ...(loc.open ? {} : S.locClosed) }}>
                {loc.open ? t("open.yes") : t("open.no")}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}