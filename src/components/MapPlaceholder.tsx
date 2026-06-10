import { S } from "@/config";
import { useEffect, useState } from "react";
import { View } from "react-native";

export default function MapPlaceholder({ t }) {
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
    <View style={S.mapPlaceholder}>
      <View style={{ position: "absolute", width: 100, height: 100, borderRadius: "50%", border: `2px solid rgba(116,198,157,.3)`, transform: `scale(${scale})`, transition: "none" }} />
      <View style={{ position: "absolute", width: 52, height: 52, borderRadius: "50%", border: `2px solid rgba(116,198,157,.5)`, transform: `scale(${scale * .85})`, transition: "none" }} />
      <View style={S.mapPin}>📍</View>
      <View style={S.mapCaption}>{t("map.caption")}</View>
    </View>
  );
}