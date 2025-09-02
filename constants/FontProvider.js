// context/FontProvider.js
import React, { createContext, useContext } from "react";
import {
  useFonts,
  ABeeZee_400Regular_Italic,
} from "@expo-google-fonts/abeezee";
import { ActivityIndicator } from "react-native";

// Create a Font Context
const FontContext = createContext();

const FontProvider = ({ children }) => {
  const [fontsLoaded] = useFonts({
    ABeeZee_400Regular_Italic,
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <FontContext.Provider value="ABeeZee_400Regular_Italic">
      {children}
    </FontContext.Provider>
  );
};

// Custom Hook to use the font
const useGlobalFont = () => {
  const fontFamily = useContext(FontContext);
  return fontFamily;
};

export { FontProvider, useGlobalFont };
