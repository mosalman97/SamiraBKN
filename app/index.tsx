import { useState, useEffect } from "react";
import { Redirect, router } from "expo-router";
import * as Font from "expo-font";
import firebase from "firebase/compat/app";
import { initializeAuth } from "firebase/auth";
import * as firebaseAuth from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

import useAuthStore from "@/stores/Auth";

// customfonts
const customFonts = {
  "ABeeZee-Italic": require("../assets/fonts/ABeeZee-Italic.ttf"),
};

const firebaseConfig = {
  apiKey: "AIzaSyAhQ0lQr4ubuqZ3ac8yXb3BIJ5B4wrFV6w",
  authDomain: "samira-bookings.firebaseapp.com",
  projectId: "samira-bookings",
  storageBucket: "samira-bookings.appspot.com",
  messagingSenderId: "442690303320",
  appId: "1:442690303320:web:eb64cb2a0e6f3bba10a12d",
};

const Home = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const { user, checkIfLogged, authLoading } = useAuthStore();
  const loadFontsAsync = async () => {
    await Font.loadAsync(customFonts);
    setFontsLoaded(true);
  };
  useEffect(() => {
    loadFontsAsync();
    const defaultApp = firebase.initializeApp(firebaseConfig);
    initializeAuth(defaultApp, {
      persistence: (firebaseAuth as any).getReactNativePersistence(
        AsyncStorage
      ),
    });
    checkIfLogged((func) => {
      return func;
    });
  }, []);

  if (!fontsLoaded || authLoading) {
    return null;
  }

  if (user) {
    return <Redirect href={"/root/tabs/home"} />;
  }

  return <Redirect href={"/auth/sign-in"} />;
};

export default Home;
