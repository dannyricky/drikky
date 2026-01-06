import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Image,
} from "react-native";

export default function OTPVerificationScreen({ route, navigation }) {
  const { phone, otp: serverOtp } = route.params; // otp from server (for testing)
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const SERVER_URL = "https://officialdrikky.atwebpages.com/otp_verify.php";

  const handleVerifyOTP = () => {
    if (!otp || otp.length < 6) {
      Alert.alert("Invalid OTP", "Please enter the 6-digit OTP");
      return;
    }

    setLoading(true);

    fetch(SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp }),
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.success) {
          Alert.alert("Success", "OTP Verified!");
          navigation.replace("Home"); // Navigate to Home screen
        } else {
          Alert.alert("Error", data.message || "Invalid or expired OTP");
        }
      })
      .catch((err) => {
        setLoading(false);
        Alert.alert("Error", "Network error. Try again.");
        console.log("OTP verify error:", err);
      });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.innerContainer}>
        {/* Logo */}
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to {phone}
        </Text>

        {/* OTP Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter OTP"
          keyboardType="numeric"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
        />

        {/* Verify Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleVerifyOTP}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Verify OTP</Text>
          )}
        </TouchableOpacity>

        {/* For testing only: show OTP from server */}
        {serverOtp && (
          <Text style={styles.debug}>[Server OTP for testing: {serverOtp}]</Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center" },
  innerContainer: { padding: 20, alignItems: "center" },
  logo: { width: 100, height: 100, marginBottom: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#F58529",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: { textAlign: "center", color: "#888", marginBottom: 20 },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 18,
    backgroundColor: "#fafafa",
    textAlign: "center",
    letterSpacing: 5,
    marginBottom: 20,
  },
  button: {
    width: "100%",
    backgroundColor: "#F58529",
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  debug: { marginTop: 10, fontSize: 12, color: "#aaa" },
});
