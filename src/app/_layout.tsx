import * as CONFIG from "@/config";
import AppContext from "@/contexts/AppContext";
import { Stack } from 'expo-router';
import { useState } from "react";

export default function App() {
  const [lang, setLang] = useState(CONFIG.defaultLang);

  const t = (key) => CONFIG.strings[lang][key] ?? CONFIG.strings["en"][key] ?? key;
  const toggleLang = () => setLang(l => l === "en" ? "fr" : "en");


  return (
    <AppContext.Provider
      value={{
        t,
        toggleLang,
      }}
    >
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </AppContext.Provider>
  )

}