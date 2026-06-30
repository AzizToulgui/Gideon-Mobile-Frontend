import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Colors, Typography, Spacing } from "@/constants/theme";
import { useUserQuery } from "@/hooks/useUser";
import { useSessionsQuery } from "@/hooks/useSessions";
import { useLogoutMutation } from "@/hooks/useAuth";

const { width: W } = Dimensions.get("window");

const LOGS = [
  {
    time: "04:22:11",
    msg: "System initialized. Handshake complete.",
    color: Colors.primaryContainer,
  },
  {
    time: "04:22:15",
    msg: "Biometric profile loaded: AGENT_01",
    color: Colors.primaryContainer,
  },
  {
    time: "04:23:01",
    msg: "Neural link stability peaking at 98.4%.",
    color: Colors.primaryContainer,
  },
  {
    time: "04:24:44",
    msg: "Warning: Minor packet loss in sector 7-G. Rerouting...",
    color: Colors.secondaryContainer,
  },
  {
    time: "04:25:00",
    msg: "Optimization routine finalized. All systems GREEN.",
    color: Colors.primaryContainer,
  },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const orbRing = useRef(new Animated.Value(0)).current;

  const { data: user, isLoading: userLoading } = useUserQuery();
  const { data: sessions } = useSessionsQuery();
  const logoutMutation = useLogoutMutation();

  useEffect(() => {
    Animated.loop(
      Animated.timing(ring1, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(ring2, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(orbRing, {
        toValue: 1,
        duration: 12000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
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
  const spinOrb = orbRing.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const colW = (W - Spacing.marginMobile * 2 - 16) / 2;

  return (
    <View style={styles.container}>
      {/* Background */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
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
                width: 800,
                height: 800,
                borderRadius: 400,
                opacity: 0.06,
                transform: [{ rotate: spin2 }],
              },
            ]}
          />
        </View>
      </View>

      {/* TopAppBar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <View style={styles.topBarLeft}>
          <MaterialIcons name="hub" size={22} color={Colors.primaryFixedDim} />
          <Text style={styles.topBarTitle}>GIDEON</Text>
        </View>
        <TouchableOpacity>
          <MaterialIcons
            name="settings"
            size={22}
            color={Colors.onSurfaceVariant}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile section */}
        <View style={styles.profileSection}>
          {/* Avatar with glow ring */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatarGlow} />
            <View style={styles.avatarInner}>
              <View style={styles.avatarPlaceholder}>
                {userLoading ? (
                  <ActivityIndicator color={Colors.primaryFixedDim} />
                ) : (
                  <MaterialIcons
                    name="person"
                    size={64}
                    color={Colors.primaryFixedDim}
                  />
                )}
              </View>
            </View>
            <Animated.View
              style={[styles.avatarOrbit, { transform: [{ rotate: spinOrb }] }]}
            >
              <View style={styles.orbitDot} />
            </Animated.View>
          </View>

          <View style={styles.authBadge}>
            <Text style={styles.authBadgeText}>AUTH LEVEL: OMEGA</Text>
          </View>
          <Text style={styles.agentName}>
            {userLoading ? "LOADING…" : (user?.username?.toUpperCase() ?? "AGENT")}
          </Text>
          <Text style={styles.agentHash}>
            {user?.email ?? "—"}
          </Text>

          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
          >
            {logoutMutation.isPending ? (
              <ActivityIndicator color={Colors.primaryFixedDim} size="small" />
            ) : (
              <>
                <MaterialIcons name="logout" size={14} color={Colors.primaryFixedDim} />
                <Text style={styles.logoutBtnText}>TERMINATE SESSION</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Status cards grid */}
        <View style={styles.grid}>
          {/* Neural Link */}
          <GlassPanel style={{ ...styles.card, width: colW }}>
            <View style={styles.cardTitleRow}>
              <View>
                <Text style={styles.cardTitle}>NEURAL LINK</Text>
                <Text style={styles.cardSubtitle}>Stability Status</Text>
              </View>
              <MaterialIcons
                name="psychology"
                size={20}
                color={Colors.primaryContainer}
              />
            </View>
            <Text style={styles.bigNum}>
              98.4<Text style={styles.bigNumUnit}> %</Text>
            </Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: "98.4%" }]} />
            </View>
            <Text style={styles.cardNote}>
              OPTIMIZED — Active synchronization nominal.
            </Text>
          </GlassPanel>

          {/* Encryption */}
          <GlassPanel style={{ ...styles.card, width: colW }}>
            <View style={styles.cardTitleRow}>
              <View>
                <Text style={styles.cardTitle}>ENCRYPTION</Text>
                <Text style={styles.cardSubtitle}>Phase Vector</Text>
              </View>
              <MaterialIcons
                name="lock"
                size={20}
                color={Colors.primaryContainer}
              />
            </View>
            <View style={styles.dotMatrix}>
              {Array.from({ length: 16 }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    { opacity: Math.random() > 0.4 ? 0.8 : 0.2 },
                  ]}
                />
              ))}
            </View>
            <Text style={styles.encText}>V-7 HYPERLINK</Text>
            <View style={styles.encStatusRow}>
              <View style={styles.encDot} />
              <Text style={styles.encStatus}>SYSTEM ENCRYPTED</Text>
            </View>
          </GlassPanel>
        </View>

        {/* Storage Uplink */}
        <GlassPanel style={styles.storageCard}>
          <View style={styles.cardTitleRow}>
            <View>
              <Text style={styles.cardTitle}>STORAGE UPLINK</Text>
              <Text style={styles.cardSubtitle}>Quantum Cache</Text>
            </View>
            <MaterialIcons
              name="cloud-upload"
              size={20}
              color={Colors.primaryContainer}
            />
          </View>
          <View style={styles.storageRows}>
            <View style={styles.storageRow}>
              <View style={styles.storageLabel}>
                <Text style={styles.storageLabelText}>Core Files</Text>
                <Text style={styles.storageLabelText}>1.2 PB</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: "70%" }]} />
              </View>
            </View>
            <View style={styles.storageRow}>
              <View style={styles.storageLabel}>
                <Text style={styles.storageLabelText}>Neural Logs</Text>
                <Text style={styles.storageLabelText}>
                  {sessions?.length ?? 0} SESSIONS
                </Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min((sessions?.length ?? 0) * 10, 100)}%` }]} />
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.syncBtn}>
            <Text style={styles.syncBtnText}>SYNC DATA STREAM</Text>
          </TouchableOpacity>
        </GlassPanel>

        {/* System logs */}
        <GlassPanel style={styles.logsCard} brackets={false}>
          {LOGS.map((log, i) => (
            <View key={i} style={styles.logRow}>
              <Text style={[styles.logTime, { color: log.color }]}>
                [{log.time}]
              </Text>
              <Text style={styles.logMsg}>{log.msg}</Text>
            </View>
          ))}
        </GlassPanel>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  bgRing: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(0, 219, 233, 0.12)",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 12,
    backgroundColor: "rgba(7, 13, 31, 0.7)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
    zIndex: 50,
  },
  topBarLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  topBarTitle: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    letterSpacing: 3,
    textTransform: "uppercase",
    fontWeight: "600",
    fontSize: 15,
  },
  scroll: {
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 120,
    gap: 20,
  },
  profileSection: { alignItems: "center", gap: 10, paddingVertical: 12 },
  avatarContainer: {
    width: 180,
    height: 180,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatarGlow: {
    position: "absolute",
    width: 164,
    height: 164,
    borderRadius: 82,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.3)",
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 24,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  avatarInner: {
    width: 148,
    height: 148,
    borderRadius: 74,
    overflow: "hidden",
    backgroundColor: Colors.surfaceContainerHighest,
  },
  avatarPlaceholder: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarOrbit: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 0.5,
    borderColor: "rgba(0,219,233,0.2)",
  },
  orbitDot: {
    position: "absolute",
    top: -3,
    left: "50%",
    marginLeft: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryFixedDim,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 4,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
  },
  authBadge: {
    borderWidth: 1,
    borderColor: "rgba(0,240,255,0.3)",
    backgroundColor: "rgba(0,240,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
  authBadgeText: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 3,
  },
  agentName: {
    ...Typography.headlineLg,
    color: Colors.primaryContainer,
    textTransform: "uppercase",
    letterSpacing: -0.5,
    textAlign: "center",
  },
  agentHash: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.7)",
    letterSpacing: 1,
    textAlign: "center",
    fontSize: 11,
  },
  logoutBtn: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.25)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    minWidth: 48,
    justifyContent: "center",
  },
  logoutBtnText: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  grid: { flexDirection: "row", gap: 16 },
  card: { flex: 1, padding: 16, gap: 12, overflow: "hidden" },
  cardTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardTitle: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    fontSize: 10,
  },
  cardSubtitle: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.6)",
    fontSize: 9,
    marginTop: 2,
  },
  bigNum: { ...Typography.headlineLg, color: Colors.primary, fontSize: 28 },
  bigNumUnit: { fontSize: 11, color: Colors.onSurfaceVariant },
  progressTrack: {
    height: 3,
    backgroundColor: Colors.surfaceVariant,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.primaryContainer,
    shadowColor: Colors.primaryContainer,
    shadowRadius: 4,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
  },
  cardNote: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.5)",
    fontSize: 8,
    textTransform: "uppercase",
    lineHeight: 12,
    letterSpacing: 0.5,
  },
  dotMatrix: { flexDirection: "row", flexWrap: "wrap", width: 72, gap: 3 },
  dot: { width: 7, height: 7, backgroundColor: Colors.primaryContainer },
  encText: { ...Typography.dataNum, color: Colors.primary, fontSize: 13 },
  encStatusRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  encDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.primaryContainer,
    shadowColor: Colors.primaryContainer,
    shadowRadius: 3,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
  },
  encStatus: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  storageCard: { padding: 16, gap: 14 },
  storageRows: { gap: 10 },
  storageRow: { gap: 5 },
  storageLabel: { flexDirection: "row", justifyContent: "space-between" },
  storageLabelText: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.8)",
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  syncBtn: {
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.3)",
    paddingVertical: 10,
    alignItems: "center",
  },
  syncBtnText: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 2.5,
  },
  logsCard: {
    padding: 14,
    backgroundColor: "rgba(0,0,0,0.5)",
    gap: 6,
  },
  logRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  logTime: { ...Typography.dataNum, fontSize: 10 },
  logMsg: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.8)",
    fontSize: 10,
    flex: 1,
    letterSpacing: 0.3,
  },
});
