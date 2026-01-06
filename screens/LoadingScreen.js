// screens/LoadingScreen.js
import React, { useEffect, useRef } from "react";
import { View, Text, Image, StyleSheet, Animated, Easing } from "react-native";

export default function LoadingScreen({ navigation }) {
  // Logo slide
  const logoTranslateY = useRef(new Animated.Value(50)).current;

  // Text slide/fade
  const textTranslateY = useRef(new Animated.Value(50)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  // Bouncing dots
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1️⃣ Logo slide up
    Animated.timing(logoTranslateY, {
      toValue: 0,
      duration: 800,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true, // SAFE
    }).start();

    // 2️⃣ Text slide + fade
    Animated.parallel([
      Animated.timing(textTranslateY, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
        delay: 300,
      }),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
        delay: 300,
      }),
    ]).start();

    // 3️⃣ Bouncing dots
    const animateDot = (dot, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot, {
            toValue: -10,
            duration: 400,
            useNativeDriver: true,
            delay,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };
    animateDot(dot1, 0);
    animateDot(dot2, 150);
    animateDot(dot3, 300);

    // Navigate to Login after 3 seconds
    const timer = setTimeout(() => navigation.replace("Login"), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Animated.Image
        source={require("../assets/logo.png")} // your logo
        style={[styles.logo, { transform: [{ translateY: logoTranslateY }] }]}
        resizeMode="contain"
      />

      {/* App name */}
      <Animated.Text
        style={[
          styles.title,
          { transform: [{ translateY: textTranslateY }], opacity: textOpacity },
        ]}
      >
        Drikky
      </Animated.Text>

      {/* Subtitle */}
      <Animated.Text
        style={[
          styles.subtitle,
          { transform: [{ translateY: textTranslateY }], opacity: textOpacity },
        ]}
      >
        Connect and chat with friends
      </Animated.Text>

      {/* Bouncing dots */}
      <View style={styles.dotsContainer}>
        <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
        <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
        <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center", alignItems: "center" },
  logo: { width: 150, height: 150, marginBottom: 10 },
  title: { fontSize: 40, fontWeight: "bold", fontFamily: "Poppins-Bold", letterSpacing: 2 },
  subtitle: { fontSize: 16, color: "#888", marginTop: 6, fontFamily: "Poppins-Regular" },
  dotsContainer: { flexDirection: "row", marginTop: 20 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#F58529", marginHorizontal: 6 },
});
