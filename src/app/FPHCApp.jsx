import { useEffect, useState } from "react";


// ═══════════════════════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════════════════════
const PACKAGES = [
  { emoji: "🩺", nameKey: "pkg.preventive", items: ["p1.i1","p1.i2","p1.i3","p1.i4"], color: "#1B4332" },
  { emoji: "🤱", nameKey: "pkg.maternal",   items: ["p2.i1","p2.i2","p2.i3","p2.i4","p2.i5"], color: "#2D6A4F" },
  { emoji: "💊", nameKey: "pkg.curative",   items: ["p3.i1","p3.i2","p3.i3","p3.i4"], color: "#1B4332" },
  { emoji: "🧠", nameKey: "pkg.mental",     items: ["p4.i1","p4.i2","p4.i3"], color: "#2D6A4F" },
  { emoji: "👨‍👩‍👧", nameKey: "pkg.family",  items: ["p5.i1","p5.i2","p5.i3"], color: "#1B4332" },
  { emoji: "🚑", nameKey: "pkg.emergency",  items: ["p6.i1","p6.i2","p6.i3"], color: "#2D6A4F" },
];

const LOCATIONS = [
  { id:1, type:"chps",   emoji:"🏠", name:"Dodowa CHPS Compound",          typeKey:"type.chps",   address:"Shai Osudoku District, Greater Accra", open:true  },
  { id:2, type:"health", emoji:"🏥", name:"Shai Osudoku District Hospital", typeKey:"type.health", address:"Dodowa, Greater Accra Region",         open:true  },
  { id:3, type:"poly",   emoji:"🏛️", name:"Accra Central Polyclinic",       typeKey:"type.poly",   address:"Korle-Bu, Accra",                      open:true  },
  { id:4, type:"mobile", emoji:"🚐", name:"Kaneshie Market Mobile Point",    typeKey:"type.mobile", address:"Kaneshie Market, Accra",               open:true  },
  { id:5, type:"mobile", emoji:"🚐", name:"Tema Lorry Park Health Point",    typeKey:"type.mobile", address:"Community 1, Tema",                    open:false },
  { id:6, type:"chps",   emoji:"🏠", name:"Sefwi Akontombra CHPS",          typeKey:"type.chps",   address:"Western North Region",                 open:true  },
];

const CHIPS = ["chip.preventive","chip.maternal","chip.curative","chip.mental","chip.family","chip.emergency"];

// ═══════════════════════════════════════════════════════════
//  STYLES (React Native StyleSheet pattern — plain objects)
// ═══════════════════════════════════════════════════════════
const C = CONFIG.theme;

const S = {
  // Shell
  safeArea:      { display:"flex", flexDirection:"column", width:"100%", height:"100%", background:C.charcoal, alignItems:"center", justifyContent:"center", fontFamily:"'Inter',sans-serif" },
  device:        { width:390, height:844, background:C.white, borderRadius:44, overflow:"hidden", position:"relative", display:"flex", flexDirection:"column", boxShadow:"0 32px 80px rgba(0,0,0,.65)", userSelect:"none" },
  notch:         { position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:120, height:34, background:C.charcoal, borderRadius:"0 0 20px 20px", zIndex:100 },
  screen:        { position:"absolute", inset:0, display:"flex", flexDirection:"column", background:C.white },

  // Lang toggle
  langBtn:       { position:"absolute", top:44, right:18, zIndex:200, background:"rgba(255,255,255,.15)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,.3)", borderRadius:20, padding:"4px 14px", fontSize:12, fontWeight:700, color:"#fff", cursor:"pointer", transition:"all .2s" },
  langBtnDark:   { background:"rgba(27,67,50,.08)", borderColor:C.greenLight, color:C.greenDeep },

  // ── Onboarding
  onboardBg:     { flex:1, background:C.greenDeep, display:"flex", flexDirection:"column" },
  slideOuter:    { flex:1, overflow:"hidden", position:"relative" },
  slidesTrack:   { display:"flex", height:"100%", transition:"transform .42s cubic-bezier(.4,0,.2,1)" },
  slide:         { minWidth:390, height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-start", padding:"74px 32px 24px", color:"#fff" },
  slideIcon:     { width:90, height:90, background:"rgba(116,198,157,.2)", border:`2px solid ${C.greenLight}`, borderRadius:28, display:"flex", alignItems:"center", justifyContent:"center", fontSize:40, marginBottom:24 },
  slideTag:      { fontSize:11, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", color:C.greenLight, marginBottom:10 },
  slideH1:       { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:40, fontWeight:800, lineHeight:1.05, textAlign:"center", color:"#fff", marginBottom:14 },
  slideH1Accent: { color:C.ochre },
  slideP:        { fontSize:14, lineHeight:1.65, textAlign:"center", color:"rgba(255,255,255,.78)", maxWidth:300 },
  chipsWrap:     { display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", marginTop:18 },
  chip:          { background:"rgba(116,198,157,.18)", border:"1px solid rgba(116,198,157,.4)", borderRadius:20, padding:"6px 14px", fontSize:12, fontWeight:500, color:"#fff" },
  statRow:       { display:"flex", gap:14, marginTop:22 },
  statBox:       { background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.14)", borderRadius:14, padding:"14px 18px", textAlign:"center", flex:1 },
  statNum:       { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:30, fontWeight:800, color:C.greenLight, lineHeight:1 },
  statLabel:     { fontSize:10, color:"rgba(255,255,255,.6)", marginTop:4 },
  onboardFoot:   { padding:"20px 28px 36px", background:C.greenDeep, display:"flex", alignItems:"center", justifyContent:"space-between" },
  dotsWrap:      { display:"flex", gap:8 },
  dot:           { width:8, height:8, borderRadius:4, background:"rgba(255,255,255,.3)", transition:"all .3s" },
  dotActive:     { width:24, background:C.greenLight },
  btnNext:       { background:C.greenLight, color:C.greenDeep, border:"none", borderRadius:12, padding:"13px 24px", fontSize:13, fontWeight:700, cursor:"pointer", transition:"all .15s" },
  btnStart:      { background:C.ochre, color:"#fff" },
  btnSkip:       { background:"none", border:"none", fontSize:13, color:"rgba(255,255,255,.5)", cursor:"pointer", padding:6 },

  // ── Dashboard
  dashHeader:    { background:C.greenDeep, padding:"52px 22px 40px", position:"relative", overflow:"hidden", flexShrink:0 },
  dashCurve:     { position:"absolute", bottom:-28, left:"-6%", right:"-6%", height:56, background:C.white, borderRadius:"50% 50% 0 0 / 100% 100% 0 0" },
  dashGreeting:  { fontSize:11, fontWeight:700, letterSpacing:1.8, textTransform:"uppercase", color:C.greenLight, marginBottom:4 },
  dashTitle:     { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:30, fontWeight:800, color:"#fff", lineHeight:1.1, marginBottom:2 },
  dashSub:       { fontSize:12, color:"rgba(255,255,255,.6)" },
  dashBody:      { flex:1, overflowY:"auto", padding:"32px 18px 20px" },
  statusBanner:  { background:C.greenPale, border:`1.5px solid ${C.greenLight}`, borderRadius:14, padding:"13px 16px", display:"flex", alignItems:"center", gap:10, marginBottom:24 },
  statusDot:     { width:10, height:10, borderRadius:5, background:C.greenMid, boxShadow:`0 0 0 4px rgba(45,106,79,.2)`, flexShrink:0 },
  statusTxt:     { fontSize:13, fontWeight:500, color:C.greenDeep, lineHeight:1.4 },
  statusBold:    { fontWeight:700 },
  sectionLbl:    { fontSize:10, fontWeight:700, letterSpacing:2, color:C.grey, marginBottom:12, marginTop:22 },
  actionGrid:    { display:"flex", flexDirection:"column", gap:12 },
  actionCard:    { borderRadius:16, padding:"20px 18px", display:"flex", alignItems:"center", gap:16, cursor:"pointer", border:"none", textAlign:"left", width:"100%", transition:"transform .18s, box-shadow .18s" },
  cardPkg:       { background:`linear-gradient(135deg, ${C.greenDeep} 0%, ${C.greenMid} 100%)` },
  cardLoc:       { background:`linear-gradient(135deg, ${C.charcoal} 0%, ${C.navy} 100%)` },
  cardNhis:      { background:C.ochrePale, border:`1.5px solid ${C.ochre}` },
  cardIcon:      { width:50, height:50, borderRadius:13, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0, background:"rgba(255,255,255,.15)" },
  cardIconNhis:  { background:"rgba(212,160,23,.15)" },
  cardText:      { flex:1 },
  cardTitle:     { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:20, fontWeight:800, color:"#fff", lineHeight:1.1, marginBottom:3 },
  cardTitleNhis: { color:C.charcoal },
  cardDesc:      { fontSize:12, color:"rgba(255,255,255,.7)", lineHeight:1.4 },
  cardDescNhis:  { color:C.grey },
  cardArrow:     { fontSize:20, color:"rgba(255,255,255,.5)", flexShrink:0 },
  quickStats:    { display:"flex", gap:10 },
  qstat:         { flex:1, background:"#fff", border:`1.5px solid ${C.greyLight}`, borderRadius:14, padding:"13px 10px", textAlign:"center" },
  qstatNum:      { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:26, fontWeight:800, color:C.greenDeep },
  qstatLbl:      { fontSize:10, color:C.grey, marginTop:3, lineHeight:1.3, whiteSpace:"pre-wrap" },

  // ── Inner screens (Packages / Locations)
  innerHeader:   { background:C.greenDeep, padding:"52px 20px 20px", flexShrink:0 },
  innerHeaderLoc:{ background:C.charcoal, padding:"52px 20px 20px", flexShrink:0 },
  backBtn:       { width:36, height:36, background:"rgba(255,255,255,.15)", border:"none", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, cursor:"pointer", color:"#fff", marginBottom:10 },
  innerTitle:    { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:28, fontWeight:800, color:"#fff", lineHeight:1.1 },
  innerSub:      { fontSize:12, color:"rgba(255,255,255,.6)", marginTop:3 },
  innerBody:     { flex:1, overflowY:"auto", padding:18 },

  // Packages
  pkgCard:       { background:"#fff", border:`1.5px solid ${C.greyLight}`, borderRadius:16, padding:16, marginBottom:12, transition:"border-color .2s" },
  pkgHead:       { display:"flex", alignItems:"center", gap:12, marginBottom:10 },
  pkgEmoji:      { fontSize:26 },
  pkgName:       { fontFamily:"'Barlow Condensed','Inter',sans-serif", fontSize:17, fontWeight:800, color:C.greenDeep, flex:1 },
  pkgBadge:      { background:C.green100, color:"#065F46", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:700 },
  pkgItems:      { display:"flex", flexDirection:"column", gap:6 },
  pkgItem:       { display:"flex", gap:8, fontSize:12.5, color:C.charcoal, lineHeight:1.45, alignItems:"flex-start" },
  pkgCheck:      { color:C.greenMid, fontWeight:700, flexShrink:0, marginTop:1 },

  // Locations
  mapPlaceholder:{ background:`linear-gradient(135deg, ${C.charcoal} 0%, ${C.navy} 100%)`, borderRadius:16, height:140, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:6, color:"rgba(255,255,255,.7)", marginBottom:16, position:"relative", overflow:"hidden" },
  mapPin:        { fontSize:26, position:"relative", zIndex:1 },
  mapCaption:    { fontSize:12, position:"relative", zIndex:1 },
  filterRow:     { display:"flex", gap:8, overflowX:"auto", marginBottom:16, paddingBottom:4 },
  filterChip:    { background:C.greyLight, border:"none", borderRadius:20, padding:"7px 14px", fontSize:12, fontWeight:600, color:C.grey, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0, transition:"all .2s" },
  filterActive:  { background:C.greenDeep, color:"#fff" },
  locCard:       { background:"#fff", border:`1.5px solid ${C.greyLight}`, borderRadius:16, padding:14, marginBottom:10, display:"flex", alignItems:"flex-start", gap:12 },
  locIconWrap:   { width:42, height:42, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 },
  locIconChps:   { background:"#D8F3DC" },
  locIconHealth: { background:"#DBEAFE" },
  locIconPoly:   { background:"#FEF3C7" },
  locIconMobile: { background:"#FCE7F3" },
  locInfo:       { flex:1 },
  locName:       { fontWeight:700, fontSize:13.5, color:C.charcoal, marginBottom:2 },
  locType:       { fontSize:10, fontWeight:700, color:C.grey, textTransform:"uppercase", letterSpacing:.8 },
  locAddress:    { fontSize:11.5, color:C.grey, marginTop:3 },
  locOpen:       { fontSize:11, fontWeight:700, color:C.green600, background:C.green100, borderRadius:6, padding:"2px 8px", marginTop:5, display:"inline-block" },
  locClosed:     { color:C.red, background:C.redPale },
};

// ═══════════════════════════════════════════════════════════
//  HOOKS
// ═══════════════════════════════════════════════════════════
function usePulse(interval = 1200) {
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setPulse(p => !p), interval);
    return () => clearInterval(id);
  }, [interval]);
  return pulse;
}

// ═══════════════════════════════════════════════════════════
//  SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════

function LangToggle({ lang, onToggle, dark }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      style={{ ...S.langBtn, ...(dark ? S.langBtnDark : {}), ...(hover ? { opacity:.85 } : {}) }}
      onClick={onToggle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {lang === "en" ? "🇫🇷 FR" : "🇬🇧 EN"}
    </button>
  );
}

function StatusDot() {
  const pulse = usePulse(1600);
  return (
    <div style={{ ...S.statusDot, boxShadow: pulse ? `0 0 0 8px rgba(45,106,79,.06)` : `0 0 0 4px rgba(45,106,79,.2)`, transition:"box-shadow .6s" }} />
  );
}


// ─── DASHBOARD ────────────────────────────────────────────
function DashboardScreen({ t, onPackages, onLocations }) {
  const pulse = usePulse(1800);

  return (
    <div style={S.screen}>
      {/* Header */}
      <div style={S.dashHeader}>
        <div style={S.dashGreeting}>{t("dash.greeting")}</div>
        <div style={S.dashTitle}>{t("dash.title")}</div>
        <div style={S.dashSub}>{t("dash.subtitle")}</div>
        {/* ECG line */}
        <svg style={{ position:"absolute", bottom:38, left:0, right:0, width:"100%", height:22, opacity:.4 }} viewBox="0 0 390 22" preserveAspectRatio="none">
          <polyline points="0,11 50,11 70,4 80,18 90,11 130,11 165,11 180,3 195,19 210,11 240,11 270,11 285,5 300,17 315,11 350,11 390,11" stroke={C.greenLight} strokeWidth="1.5" fill="none" />
        </svg>
        <div style={S.dashCurve} />
      </div>

      {/* Body */}
      <div style={S.dashBody}>
        {/* Status banner */}
        <div style={S.statusBanner}>
          <StatusDot />
          <div style={S.statusTxt}>
            <span style={S.statusBold}>{t("status.active")} — </span>
            {t("status.msg")}
          </div>
        </div>

        <div style={S.sectionLbl}>{t("section.explore")}</div>
        <div style={S.actionGrid}>
          <ActionCard style={S.cardPkg} iconStyle={S.cardIcon} icon="💊"
            title={t("card.pkg.title")} desc={t("card.pkg.desc")}
            onPress={onPackages} />
          <ActionCard style={S.cardLoc} iconStyle={S.cardIcon} icon="📍"
            title={t("card.loc.title")} desc={t("card.loc.desc")}
            onPress={onLocations} />
          <ActionCard style={{ ...S.actionCard, ...S.cardNhis }} iconStyle={{ ...S.cardIcon, ...S.cardIconNhis }} icon="🪪"
            title={t("card.nhis.title")} desc={t("card.nhis.desc")}
            titleStyle={S.cardTitleNhis} descStyle={S.cardDescNhis}
            arrowStyle={{ color:C.charcoal, opacity:.35 }}
            onPress={() => {}} isNhis />
        </div>

        <div style={S.sectionLbl}>{t("section.stats")}</div>
        <div style={S.quickStats}>
          {[
            { num:"150",  key:"qstat.districts" },
            { num:"350+", key:"qstat.points"    },
            { num:"2027", key:"qstat.national"  },
          ].map(s => (
            <div key={s.key} style={S.qstat}>
              <div style={S.qstatNum}>{s.num}</div>
              <div style={S.qstatLbl}>{t(s.key)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActionCard({ style, iconStyle, icon, title, desc, titleStyle, descStyle, arrowStyle, onPress, isNhis }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      style={{ ...S.actionCard, ...(isNhis ? {} : style), ...(isNhis ? style : {}), ...(hover ? { transform:"translateY(-2px)", boxShadow:"0 8px 32px rgba(0,0,0,.14)" } : {}) }}
      onClick={onPress}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={iconStyle}>{icon}</div>
      <div style={S.cardText}>
        <div style={{ ...S.cardTitle, ...(titleStyle || {}) }}>{title}</div>
        <div style={{ ...S.cardDesc, ...(descStyle || {}) }}>{desc}</div>
      </div>
      <div style={{ ...S.cardArrow, ...(arrowStyle || {}) }}>›</div>
    </button>
  );
}

// ─── PACKAGES SCREEN ──────────────────────────────────────
function PackagesScreen({ t, onBack }) {
  return (
    <div style={S.screen}>
      <div style={S.innerHeader}>
        <button style={S.backBtn} onClick={onBack}>‹</button>
        <div style={S.innerTitle}>{t("pkg.title")}</div>
        <div style={S.innerSub}>{t("pkg.sub")}</div>
      </div>
      <div style={S.innerBody}>
        {PACKAGES.map((pkg, i) => (
          <div key={i} style={S.pkgCard}>
            <div style={S.pkgHead}>
              <span style={S.pkgEmoji}>{pkg.emoji}</span>
              <span style={S.pkgName}>{t(pkg.nameKey)}</span>
              <span style={S.pkgBadge}>{t("badge.free")}</span>
            </div>
            <div style={S.pkgItems}>
              {pkg.items.map(ik => (
                <div key={ik} style={S.pkgItem}>
                  <span style={S.pkgCheck}>✓</span>
                  <span>{t(ik)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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
    <div style={S.screen}>
      <div style={{ ...S.innerHeader, ...S.innerHeaderLoc }}>
        <button style={S.backBtn} onClick={onBack}>‹</button>
        <div style={S.innerTitle}>{t("loc.title")}</div>
        <div style={S.innerSub}>{t("loc.sub")}</div>
      </div>
      <div style={S.innerBody}>
        {/* Map placeholder with ping animation */}
        <MapPlaceholder t={t} />

        {/* Filters */}
        <div style={{ ...S.filterRow, msOverflowStyle:"none", scrollbarWidth:"none" }}>
          {filters.map(f => (
            <button
              key={f.key}
              style={{ ...S.filterChip, ...(filter === f.key ? S.filterActive : {}) }}
              onClick={() => setFilter(f.key)}
            >{t(f.label)}</button>
          ))}
        </div>

        {/* Location cards */}
        {visible.map(loc => (
          <div key={loc.id} style={S.locCard}>
            <div style={{ ...S.locIconWrap, ...iconStyles[loc.type] }}>{loc.emoji}</div>
            <div style={S.locInfo}>
              <div style={S.locName}>{loc.name}</div>
              <div style={S.locType}>{t(loc.typeKey)}</div>
              <div style={S.locAddress}>{loc.address}</div>
              <span style={{ ...S.locOpen, ...(loc.open ? {} : S.locClosed) }}>
                {loc.open ? t("open.yes") : t("open.no")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapPlaceholder({ t }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    let grow = true;
    const id = setInterval(() => {
      setScale(s => {
        const next = grow ? s + 0.012 : s - 0.012;
        if (next >= 1.4) grow = false;
        if (next <= 1.0) grow = true;
        return next;
      });
    }, 40);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={S.mapPlaceholder}>
      <div style={{ position:"absolute", width:100, height:100, borderRadius:"50%", border:`2px solid rgba(116,198,157,.3)`, transform:`scale(${scale})`, transition:"none" }} />
      <div style={{ position:"absolute", width:52, height:52, borderRadius:"50%", border:`2px solid rgba(116,198,157,.5)`, transform:`scale(${scale * .85})`, transition:"none" }} />
      <div style={S.mapPin}>📍</div>
      <div style={S.mapCaption}>{t("map.caption")}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════════════════════
export default function App() {
  const [lang, setLang] = useState(CONFIG.defaultLang);
  const [screen, setScreen] = useState("onboarding"); // onboarding | dashboard | packages | locations

  const t = (key) => CONFIG.strings[lang][key] ?? CONFIG.strings["en"][key] ?? key;
  const toggleLang = () => setLang(l => l === "en" ? "fr" : "en");

  const darkScreens = ["dashboard","packages","locations"];
  const isDark = darkScreens.includes(screen);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { display: none; }
        @media (max-width: 430px) {
          .device-shell { width: 100vw !important; height: 100dvh !important; border-radius: 0 !important; }
        }
      `}</style>

      <div style={S.safeArea}>
        <div className="device-shell" style={S.device}>
          <div style={S.notch} />

          <LangToggle lang={lang} onToggle={toggleLang} dark={isDark} />

          {screen === "onboarding" && (
            <OnboardingScreen lang={lang} t={t} onDone={() => setScreen("dashboard")} />
          )}
          {screen === "dashboard" && (
            <DashboardScreen t={t} onPackages={() => setScreen("packages")} onLocations={() => setScreen("locations")} />
          )}
          {screen === "packages" && (
            <PackagesScreen t={t} onBack={() => setScreen("dashboard")} />
          )}
          {screen === "locations" && (
            <LocationsScreen t={t} onBack={() => setScreen("dashboard")} />
          )}
        </div>
      </div>
    </>
  );
}
