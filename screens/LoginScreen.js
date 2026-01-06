// screens/PhoneLoginScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";

export default function PhoneLoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(null); // latest OTP from server
  const [pollingInterval, setPollingInterval] = useState(null);

  const SERVER_URL = "https://officialdrikky.atwebpages.com/otp_api.php";

  const handleSendOTP = () => {
    if (!phone || phone.length < 10) {
      Alert.alert("Invalid Number", "Please enter a valid phone number");
      return;
    }

    setLoading(true);

    // Start polling server every 2 seconds to check if OTP exists
    const interval = setInterval(() => {
      fetch(SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            // OTP received from server
            setOtp(data.otp); // for testing; in production remove OTP from response
            clearInterval(interval);
            setLoading(false);
            navigation.navigate("OTPVerification", { phone, otp: data.otp });
          }
        })
        .catch((err) => {
          console.log("OTP Polling Error:", err);
          setLoading(false);
        });
    }, 2000);

    setPollingInterval(interval);
  };

  // Cleanup polling when component unmounts
  useEffect(() => {
    return () => {
      if (pollingInterval) clearInterval(pollingInterval);
    };
  }, [pollingInterval]);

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

        {/* App Name */}
        <Text style={styles.title}>Drikky</Text>
        <Text style={styles.subtitle}>Connect and chat with friends</Text>

        {/* Phone Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        {/* Send OTP Button */}
        <TouchableOpacity style={styles.button} onPress={handleSendOTP} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Send OTP</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", justifyContent: "center" },
  innerContainer: { padding: 20, alignItems: "center" },
  logo: { width: 120, height: 120, marginBottom: 20 },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#F58529",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: { textAlign: "center", color: "#888", marginBottom: 25 },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  button: {
    width: "100%",
    backgroundColor: "#F58529",
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 5,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },
});
