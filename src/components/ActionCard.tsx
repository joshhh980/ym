import { S } from "@/config";
import { useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function ActionCard({ style, iconStyle, icon, title, desc, titleStyle, descStyle, arrowStyle, onPress, isNhis }) {
  const [hover, setHover] = useState(false);
  return (
    <TouchableOpacity
      style={{ ...S.actionCard, ...(isNhis ? {} : style), ...(isNhis ? style : {}), ...(hover ? { transform:"translateY(-2px)", boxShadow:"0 8px 32px rgba(0,0,0,.14)" } : {}) }}
      onPress={onPress}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <View style={iconStyle}>{icon}</View>
      <View style={S.cardText}>
        <View style={{ ...S.cardTitle, ...(titleStyle || {}) }}>{title}</View>
        <View style={{ ...S.cardDesc, ...(descStyle || {}) }}>{desc}</View>
      </View>
      <View style={{ ...S.cardArrow, ...(arrowStyle || {}) }}>›</View>
    </TouchableOpacity>
  );
}
