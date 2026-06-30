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
import { useRegisterMutation } from "@/hooks/useAuth";

export default function SignupScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const registerMutation = useRegisterMutation();

  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0.5)).current;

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
        duration: 45000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(ring3, {
        toValue: 1,
        duration: 120000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.5,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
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

  const renderInput = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    placeholder: string,
    key: string,
    secure = false,
    keyboardType: any = "default",
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={[styles.input, focusedField === key && styles.inputFocused]}
          placeholder={placeholder}
          placeholderTextColor="rgba(132,148,149,0.4)"
          value={value}
          onChangeText={onChange}
          onFocus={() => setFocusedField(key)}
          onBlur={() => setFocusedField(null)}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <View
          style={[
            styles.inputUnderline,
            focusedField === key && styles.inputUnderlineActive,
          ]}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Background rings */}
      <View style={styles.orbitalBg} pointerEvents="none">
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 800,
              height: 800,
              borderRadius: 400,
              transform: [{ rotate: spin1 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 600,
              height: 600,
              borderRadius: 300,
              opacity: 0.12,
              transform: [{ rotate: spin2 }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.bgRing,
            {
              width: 1000,
              height: 1000,
              borderRadius: 500,
              opacity: 0.06,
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
            {/* Top bar */}
            <View style={styles.topBar}>
              <View style={styles.topBarLeft}>
                <MaterialIcons
                  name="shield"
                  size={22}
                  color={Colors.primaryFixedDim}
                />
                <Text style={styles.topBarTitle}>AETHERIS PROTOCOL</Text>
              </View>
              <TouchableOpacity>
                <MaterialIcons
                  name="settings-input-antenna"
                  size={22}
                  color={Colors.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>

            {/* Signup card */}
            <GlassPanel style={styles.card}>
              {/* Auth level badge */}
              <View style={styles.authBadge}>
                <Text style={styles.authBadgeText}>AUTHENTICATION LEVEL 0</Text>
              </View>

              <Text style={styles.cardTitle}>GIDEON</Text>
              <Text style={styles.cardSubtitle}>
                Establish neural-link credentials to proceed.
              </Text>

              <View style={styles.formSection}>
                {renderInput(
                  "PROTOCOL NAME",
                  username,
                  setUsername,
                  "IDENTITY_GHOST",
                  "username",
                )}
                {renderInput(
                  "ACCESS KEY",
                  email,
                  setEmail,
                  "ENCRYPTED_RELAY@HUB.COM",
                  "email",
                  false,
                  "email-address",
                )}
                {renderInput(
                  "CIPHER",
                  password,
                  setPassword,
                  "••••••••••••",
                  "password",
                  true,
                )}

                {/* Agreements checkbox */}
                <TouchableOpacity
                  style={styles.agreementRow}
                  onPress={() => setAgreed(!agreed)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[styles.checkbox, agreed && styles.checkboxChecked]}
                  >
                    {agreed && (
                      <MaterialIcons
                        name="check"
                        size={12}
                        color={Colors.onPrimaryFixed}
                      />
                    )}
                  </View>
                  <Text style={styles.agreementText}>
                    I accept the{" "}
                    <Text style={styles.agreementLink}>
                      Protocol Agreements
                    </Text>{" "}
                    and neural-sync directives.
                  </Text>
                </TouchableOpacity>

                {/* Submit */}
                <Pressable
                  style={({ pressed }) => [
                    styles.submitBtn,
                    pressed && { opacity: 0.85 },
                    registerMutation.isPending && { opacity: 0.7 },
                  ]}
                  onPress={() => {
                    if (!username.trim() || !email.trim() || !password.trim()) {
                      Alert.alert("INPUT ERROR", "Please fill in all fields.");
                      return;
                    }
                    if (username.trim().length < 3) {
                      Alert.alert("INPUT ERROR", "Username must be at least 3 characters.");
                      return;
                    }
                    if (password.length < 8) {
                      Alert.alert("INPUT ERROR", "Password must be at least 8 characters.");
                      return;
                    }
                    if (!agreed) {
                      Alert.alert(
                        "PROTOCOL AGREEMENT",
                        "You must accept the protocol agreements.",
                      );
                      return;
                    }
                    registerMutation.mutate(
                      { username: username.trim(), email: email.trim(), password },
                      {
                        onError: (err) =>
                          Alert.alert("REGISTRATION FAILED", err.message),
                      },
                    );
                  }}
                  disabled={registerMutation.isPending}
                >
                  {registerMutation.isPending ? (
                    <ActivityIndicator color={Colors.primaryFixed} />
                  ) : (
                    <Text style={styles.submitBtnText}>INITIALIZE PROTOCOL</Text>
                  )}
                </Pressable>

                <TouchableOpacity
                  style={styles.loginLink}
                  onPress={() => router.back()}
                >
                  <Text style={styles.loginLinkText}>
                    ALREADY SYNCHRONIZED? ACCESS TERMINAL
                  </Text>
                </TouchableOpacity>
              </View>
            </GlassPanel>

            {/* Footer status */}
            <View style={styles.footer}>
              <View style={styles.footerLeft}>
                <Text style={styles.footerMeta}>CORE STATUS</Text>
                <View style={styles.statusRow}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>SYSTEM ONLINE</Text>
                </View>
              </View>
              <View style={styles.footerRight}>
                <Text style={styles.footerMeta}>ENCRYPTION PHASE</Text>
                <Text style={styles.footerValue}>SHA-512 // GIDEON-V4</Text>
              </View>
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
    borderWidth: 1,
    borderColor: "rgba(0, 219, 233, 0.05)",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: 64,
    marginBottom: 20,
  },
  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  topBarTitle: {
    ...Typography.headlineLgMobile,
    color: Colors.primaryFixedDim,
    letterSpacing: 2,
    textTransform: "uppercase",
    fontSize: 16,
  },
  card: {
    width: "100%",
    padding: 28,
    gap: 12,
    alignItems: "center",
  },
  authBadge: {
    backgroundColor: Colors.primaryFixedDim,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  authBadgeText: {
    ...Typography.labelSm,
    color: Colors.onPrimaryFixed,
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  cardTitle: {
    ...Typography.headlineLg,
    color: Colors.primary,
    letterSpacing: 2,
    textTransform: "uppercase",
    textAlign: "center",
  },
  cardSubtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    textAlign: "center",
    opacity: 0.7,
    marginBottom: 8,
  },
  formSection: {
    width: "100%",
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  inputWrap: {
    position: "relative",
  },
  input: {
    backgroundColor: "transparent",
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
    color: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 4,
    fontSize: 14,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    letterSpacing: 0.5,
  },
  inputFocused: {
    borderBottomColor: Colors.primaryFixedDim,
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
  agreementRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.primaryFixedDim,
    borderColor: Colors.primaryFixedDim,
  },
  agreementText: {
    flex: 1,
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    fontSize: 11,
    lineHeight: 16,
  },
  agreementLink: {
    color: Colors.primaryFixed,
  },
  submitBtn: {
    borderWidth: 1,
    borderColor: Colors.primaryFixedDim,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 15,
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  submitBtnText: {
    ...Typography.headlineLgMobile,
    color: Colors.primaryFixed,
    letterSpacing: 3,
    textTransform: "uppercase",
    fontSize: 16,
  },
  loginLink: {
    alignItems: "center",
  },
  loginLinkText: {
    ...Typography.labelSm,
    color: Colors.outline,
    fontSize: 10,
    textTransform: "uppercase",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 24,
    paddingHorizontal: 4,
  },
  footerLeft: {
    gap: 4,
  },
  footerRight: {
    gap: 4,
    alignItems: "flex-end",
  },
  footerMeta: {
    ...Typography.dataNum,
    fontSize: 9,
    color: Colors.outline,
    textTransform: "uppercase",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryFixedDim,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 4,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
  },
  statusText: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    fontSize: 10,
    textTransform: "uppercase",
  },
  footerValue: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    fontSize: 10,
  },
});
