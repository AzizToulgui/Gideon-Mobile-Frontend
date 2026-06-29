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
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Colors, Typography, Spacing } from "@/constants/theme";

const { width: W } = Dimensions.get("window");

const SESSIONS = [
  {
    id: "1",
    timestamp: "2023.10.24 // 14:22:09",
    text: '"Analyze current power distribution across sectors 7 and 9. Initiate secondary cooling protocols if thermal variance exceeds 0.04%."',
    duration: "00:00:12.4",
    confidence: "99.98%",
    node: "verified_session",
  },
  {
    id: "2",
    timestamp: "2023.10.23 // 09:45:12",
    text: '"Gideon, summarize the late-night data harvest from the edge nodes. Are there any anomalies in the neural lattice?"',
    duration: "00:00:08.1",
    confidence: "98.42%",
    node: "archive_node_2",
  },
  {
    id: "3",
    timestamp: "2023.10.22 // 23:11:55",
    text: '"Enter silent mode. Notify only if critical system breach is detected by the sentinel process."',
    duration: "00:00:05.9",
    confidence: "100.00%",
    node: "archive_node_2",
  },
  {
    id: "4",
    timestamp: "2023.10.21 // 17:03:44",
    text: '"Run a full diagnostic on the encryption lattice and report any phase deviation greater than 0.02%."',
    duration: "00:00:10.2",
    confidence: "97.81%",
    node: "primary_node",
  },
];

function SessionCard({
  session,
  opacity = 1,
}: {
  session: (typeof SESSIONS)[0];
  opacity?: number;
}) {
  return (
    <GlassPanel style={[styles.card, { opacity }]}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardMetaLabel}>TIMESTAMP_UTC</Text>
          <Text style={styles.cardTimestamp}>{session.timestamp}</Text>
        </View>
        <TouchableOpacity style={styles.replayBtn}>
          <MaterialIcons name="replay" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>
      <View style={styles.cardTranscription}>
        <View style={styles.transcriptionTitle}>
          <MaterialIcons name="mic" size={14} color={Colors.primaryContainer} />
          <Text style={styles.transcriptionTitleText}>INPUT_TRANSCRIPTION</Text>
        </View>
        <Text style={styles.transcriptionText}>{session.text}</Text>
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.metaGroup}>
          <View style={styles.metaItem}>
            <Text style={styles.metaKey}>DURATION</Text>
            <Text style={styles.metaValue}>{session.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaKey}>CONFIDENCE</Text>
            <Text
              style={[styles.metaValue, { color: Colors.primaryContainer }]}
            >
              {session.confidence}
            </Text>
          </View>
        </View>
        <View style={styles.nodeRow}>
          <View style={styles.nodeDot} />
          <Text style={styles.nodeText}>{session.node}</Text>
        </View>
      </View>
    </GlassPanel>
  );
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;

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
  }, []);

  const spin1 = ring1.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const spin2 = ring2.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });

  return (
    <View style={styles.container}>
      {/* Background rings */}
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
                width: 400,
                height: 400,
                borderRadius: 200,
                opacity: 0.08,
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
            color={Colors.primaryFixedDim}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerBadgeRow}>
            <View style={styles.systemBadge}>
              <Text style={styles.systemBadgeText}>SYSTEM ONLINE</Text>
            </View>
            <Text style={styles.headerMeta}>LOG_RECOVERY_ACTIVE</Text>
          </View>
          <Text style={styles.headerTitle}>SESSION_HISTORY</Text>
          <Text style={styles.headerSubtitle}>
            Retrieved {SESSIONS.length} past interactions from encrypted local
            storage. Decryption level: OMNISCIENT.
          </Text>
        </View>

        {/* Session list */}
        <View style={styles.list}>
          {SESSIONS.map((session, i) => (
            <SessionCard
              key={session.id}
              session={session}
              opacity={1 - i * 0.12}
            />
          ))}
        </View>

        {/* Metrics card */}
        <GlassPanel style={styles.metricsCard}>
          <MaterialIcons
            name="query-stats"
            size={36}
            color={Colors.primary}
            style={{ marginBottom: 8 }}
          />
          <Text style={styles.metricsTitle}>INTERACTION_METRICS</Text>
          <Text style={styles.metricsSubtitle}>EFFICIENCY RATING: OPTIMAL</Text>
        </GlassPanel>

        {/* End of stream */}
        <View style={styles.eofContainer}>
          <View style={styles.eofLine} />
          <Text style={styles.eofText}>END OF DATA STREAM</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  bgRing: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(0, 219, 233, 0.1)",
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
    paddingBottom: 40,
    gap: 20,
  },
  header: { gap: 8 },
  headerBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },
  systemBadge: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  systemBadgeText: {
    ...Typography.labelSm,
    color: Colors.onPrimaryContainer,
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  headerMeta: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.6)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  headerTitle: {
    ...Typography.headlineLg,
    color: Colors.primary,
    letterSpacing: -1,
    textTransform: "uppercase",
    fontSize: 28,
  },
  headerSubtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    fontSize: 14,
  },
  list: { gap: 16 },
  card: { padding: 20, gap: 14 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardMetaLabel: {
    ...Typography.labelSm,
    color: "rgba(0,219,233,0.7)",
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 3,
  },
  cardTimestamp: { ...Typography.dataNum, color: Colors.primary, fontSize: 13 },
  replayBtn: {
    padding: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.2)",
    backgroundColor: "rgba(0,219,233,0.05)",
  },
  cardTranscription: { gap: 8 },
  transcriptionTitle: { flexDirection: "row", alignItems: "center", gap: 6 },
  transcriptionTitleText: {
    ...Typography.labelSm,
    color: Colors.onSurface,
    textTransform: "uppercase",
    letterSpacing: 2,
    fontSize: 10,
  },
  transcriptionText: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderLeftColor: "rgba(0,219,233,0.2)",
    lineHeight: 24,
    fontSize: 14,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  metaGroup: { flexDirection: "row", gap: 20 },
  metaItem: { gap: 2 },
  metaKey: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.4)",
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  metaValue: {
    ...Typography.dataNum,
    color: Colors.onSurfaceVariant,
    fontSize: 12,
  },
  nodeRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  nodeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(0,219,233,0.4)",
  },
  nodeText: {
    ...Typography.labelSm,
    color: "rgba(0,219,233,0.6)",
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  metricsCard: {
    padding: 24,
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(7,13,31,0.6)",
  },
  metricsTitle: {
    ...Typography.headlineLgMobile,
    color: Colors.primaryContainer,
    letterSpacing: -0.5,
    textTransform: "uppercase",
    textAlign: "center",
  },
  metricsSubtitle: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.6)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 3,
  },
  eofContainer: { alignItems: "center", paddingVertical: 24, gap: 12 },
  eofLine: { width: 96, height: 1, backgroundColor: "rgba(0,219,233,0.2)" },
  eofText: {
    ...Typography.labelSm,
    color: "rgba(185,202,203,0.4)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 4,
  },
});
