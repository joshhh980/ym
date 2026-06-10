import { S } from "@/config";
import usePulse from "@/hooks/use-pulse";
import { View } from "react-native";

export function StatusDot() {
  const pulse = usePulse(1600);
  return (
    <View style={{ ...S.statusDot, boxShadow: pulse ? `0 0 0 8px rgba(45,106,79,.06)` : `0 0 0 4px rgba(45,106,79,.2)`, transition: "box-shadow .6s" }} />
  );
}