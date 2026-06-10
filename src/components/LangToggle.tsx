import { S } from "@/config";
import { useState } from "react";
import { TouchableOpacity } from "react-native";

export default function LangToggle({ lang, onToggle, dark }) {
  const [hover, setHover] = useState(false);
  return (
    <TouchableOpacity
      style={{ ...S.langBtn, ...(dark ? S.langBtnDark : {}), ...(hover ? { opacity:.85 } : {}) }}
      onPress={onToggle}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {lang === "en" ? "🇫🇷 FR" : "🇬🇧 EN"}
    </TouchableOpacity>
  );
}