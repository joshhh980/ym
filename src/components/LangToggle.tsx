export default function LangToggle({ lang, onToggle, dark }) {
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