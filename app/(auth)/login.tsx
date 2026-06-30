import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Colors, Typography, Spacing } from "@/constants/theme";
import { useLoginMutation } from "@/hooks/useAuth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const loginMutation = useLoginMutation();

  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(ring1, {
        toValue: 1,
        duration: 60000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(ring2, {
        toValue: 1,
        duration: 120000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(ring3, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.12,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const spin1 = ring1.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const spin2 = ring2.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });
  const spin3 = ring3.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      {/* Background orbital rings */}
      <View style={styles.orbitalBg} pointerEvents="none">
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 600,
              height: 600,
              borderRadius: 300,
              transform: [{ rotate: spin1 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 900,
              height: 900,
              borderRadius: 450,
              opacity: 0.08,
              transform: [{ rotate: spin2 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 400,
              height: 400,
              borderRadius: 200,
              opacity: 0.05,
              transform: [{ rotate: spin3 }],
            },
          ]}
        />
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <Animated.View
                style={[
                  styles.logoWrap,
                  { transform: [{ scale: pulseScale }] },
                ]}
              >
                <MaterialIcons
                  name="shield"
                  size={64}
                  color={Colors.primaryFixedDim}
                />
              </Animated.View>
              <Text style={styles.title}>GIDEON</Text>
              <Text style={styles.subtitle}>AETHERIS PROTOCOL V.4.0.2</Text>
            </View>

            {/* Glass form */}
            <GlassPanel style={styles.formPanel}>
              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>[ ACCESS KEY ]</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={[styles.input, emailFocused && styles.inputFocused]}
                    placeholder="IDENT_SERIAL@AETHERIS.OS"
                    placeholderTextColor="rgba(132,148,149,0.5)"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <View
                    style={[
                      styles.inputUnderline,
                      emailFocused && styles.inputUnderlineActive,
                    ]}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>[ PRIVATE CIPHER ]</Text>
                <View style={styles.inputWrap}>
                  <TextInput
                    style={[
                      styles.input,
                      passwordFocused && styles.inputFocused,
                    ]}
                    placeholder="••••••••••••"
                    placeholderTextColor="rgba(132,148,149,0.5)"
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    secureTextEntry
                  />
                  <View
                    style={[
                      styles.inputUnderline,
                      passwordFocused && styles.inputUnderlineActive,
                    ]}
                  />
                </View>
              </View>

              {/* Login Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.loginBtn,
                  pressed && { opacity: 0.85 },
                  loginMutation.isPending && { opacity: 0.7 },
                ]}
                onPress={() => {
                  if (!email.trim() || !password.trim()) {
                    Alert.alert("INPUT ERROR", "Please fill in all fields.");
                    return;
                  }
                  if (password.length < 8) {
                    Alert.alert("INPUT ERROR", "Password must be at least 8 characters.");
                    return;
                  }
                  loginMutation.mutate(
                    { identifier: email.trim(), password },
                    {
                      onError: (err) =>
                        Alert.alert("AUTH FAILED", err.message),
                    },
                  );
                }}
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? (
                  <ActivityIndicator color={Colors.onPrimary} />
                ) : (
                  <>
                    <Text style={styles.loginBtnText}>INITIALIZE SESSION</Text>
                    <MaterialIcons
                      name="login"
                      size={20}
                      color={Colors.onPrimary}
                    />
                  </>
                )}
              </Pressable>

              {/* Biometric divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>
                  ALTERNATIVE AUTHORIZATION
                </Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Fingerprint */}
              <TouchableOpacity style={styles.biometricBtn}>
                <View style={styles.biometricIcon}>
                  <MaterialIcons
                    name="fingerprint"
                    size={32}
                    color={Colors.primaryFixedDim}
                  />
                </View>
                <Text style={styles.biometricText}>NEURAL LINK SYNC</Text>
              </TouchableOpacity>
            </GlassPanel>

            {/* Footer */}
            <View style={styles.footer}>
              <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
                <Text style={styles.footerLink}>[ REQUEST UPLINK ]</Text>
              </TouchableOpacity>
              <View style={styles.onlineIndicator}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>SYSTEM ONLINE</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.footerLink}>[ PROTOCOL FAQ ]</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.void,
  },
  orbitalBg: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  bgRing: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(0, 219, 233, 0.2)",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginTop: 32,
    marginBottom: 36,
  },
  logoWrap: {
    marginBottom: 16,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 24,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 0 },
  },
  title: {
    ...Typography.headlineLgMobile,
    color: Colors.primaryFixedDim,
    letterSpacing: 4,
    textTransform: "uppercase",
  },
  subtitle: {
    ...Typography.labelSm,
    color: Colors.outline,
    marginTop: 6,
    textTransform: "uppercase",
  },
  formPanel: {
    width: "100%",
    padding: 32,
    gap: 28,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    textTransform: "uppercase",
  },
  inputWrap: {
    position: "relative",
  },
  input: {
    backgroundColor: "transparent",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    color: Colors.onSurface,
    paddingVertical: 12,
    paddingHorizontal: 0,
    fontSize: 14,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    letterSpacing: 1,
  },
  inputFocused: {
    borderBottomColor: "rgba(0,219,233,0.3)",
  },
  inputUnderline: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: 1,
    width: 0,
    backgroundColor: Colors.primaryFixedDim,
  },
  inputUnderlineActive: {
    width: "100%",
  },
  loginBtn: {
    backgroundColor: Colors.primaryFixedDim,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 20,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  loginBtnText: {
    ...Typography.labelSm,
    color: Colors.onPrimary,
    fontWeight: "700",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  dividerText: {
    ...Typography.labelSm,
    color: Colors.outline,
    fontSize: 10,
    textTransform: "uppercase",
  },
  biometricBtn: {
    alignItems: "center",
    gap: 8,
  },
  biometricIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  biometricText: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    textTransform: "uppercase",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginTop: 28,
    paddingHorizontal: 4,
  },
  footerLink: {
    ...Typography.labelSm,
    color: Colors.outline,
    fontSize: 10,
    textTransform: "uppercase",
  },
  onlineIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryFixedDim,
  },
  onlineText: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    fontSize: 10,
    textTransform: "uppercase",
  },
});
