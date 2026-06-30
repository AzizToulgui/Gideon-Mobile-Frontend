import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Colors, Typography, Spacing } from "@/constants/theme";
import {
  useSessionsQuery,
  useDeleteSessionMutation,
  Session,
} from "@/hooks/useSessions";

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} // ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function SessionCard({
  session,
  opacity = 1,
  onDelete,
  isDeleting,
}: {
  session: Session;
  opacity?: number;
  onDelete: () => void;
  isDeleting: boolean;
}) {
  return (
    <GlassPanel style={{ ...styles.card, opacity }}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardMetaLabel}>TIMESTAMP_UTC</Text>
          <Text style={styles.cardTimestamp}>
            {formatTimestamp(session.createdAt)}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.replayBtn}
          onPress={onDelete}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : (
            <MaterialIcons name="delete-outline" size={22} color={Colors.primary} />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.cardTranscription}>
        <View style={styles.transcriptionTitle}>
          <MaterialIcons name="mic" size={14} color={Colors.primaryContainer} />
          <Text style={styles.transcriptionTitleText}>SESSION_TITLE</Text>
        </View>
        <Text style={styles.transcriptionText}>
          {session.title ?? "Untitled session"}
        </Text>
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.metaGroup}>
          <View style={styles.metaItem}>
            <Text style={styles.metaKey}>ID</Text>
            <Text style={styles.metaValue}>{session.id.slice(0, 8)}…</Text>
          </View>
        </View>
        <View style={styles.nodeRow}>
          <View style={styles.nodeDot} />
          <Text style={styles.nodeText}>active_node</Text>
        </View>
      </View>
    </GlassPanel>
  );
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;

  const { data: sessions, isLoading, isError, refetch } = useSessionsQuery();
  const deleteSession = useDeleteSessionMutation();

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

  function handleDelete(id: string) {
    Alert.alert(
      "DELETE SESSION",
      "Purge this session from the archive?",
      [
        { text: "CANCEL", style: "cancel" },
        {
          text: "PURGE",
          style: "destructive",
          onPress: () =>
            deleteSession.mutate(id, {
              onError: (err) =>
                Alert.alert("DELETE FAILED", err.message),
            }),
        },
      ],
    );
  }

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
        <TouchableOpacity onPress={() => refetch()}>
          <MaterialIcons
            name="refresh"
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
            {isLoading
              ? "Retrieving encrypted session archive…"
              : isError
                ? "Failed to retrieve archive. Tap refresh."
                : `Retrieved ${sessions?.length ?? 0} past interactions from encrypted storage.`}
          </Text>
        </View>

        {/* Loading */}
        {isLoading && (
          <View style={styles.centerState}>
            <ActivityIndicator color={Colors.primaryFixedDim} size="large" />
            <Text style={styles.stateText}>DECRYPTING ARCHIVE…</Text>
          </View>
        )}

        {/* Error */}
        {isError && !isLoading && (
          <View style={styles.centerState}>
            <MaterialIcons
              name="error-outline"
              size={40}
              color={Colors.primaryFixedDim}
            />
            <Text style={styles.stateText}>ARCHIVE UNAVAILABLE</Text>
          </View>
        )}

        {/* Empty */}
        {!isLoading && !isError && sessions?.length === 0 && (
          <View style={styles.centerState}>
            <MaterialIcons
              name="inbox"
              size={40}
              color={Colors.primaryFixedDim}
              style={{ opacity: 0.5 }}
            />
            <Text style={styles.stateText}>NO SESSIONS LOGGED</Text>
          </View>
        )}

        {/* Session list */}
        {!isLoading && !isError && sessions && sessions.length > 0 && (
          <View style={styles.list}>
            {sessions.map((session, i) => (
              <SessionCard
                key={session.id}
                session={session}
                opacity={Math.max(0.4, 1 - i * 0.08)}
                onDelete={() => handleDelete(session.id)}
                isDeleting={
                  deleteSession.isPending &&
                  deleteSession.variables === session.id
                }
              />
            ))}
          </View>
        )}

        {/* Metrics card */}
        {!isLoading && !isError && (
          <GlassPanel style={styles.metricsCard}>
            <MaterialIcons
              name="query-stats"
              size={36}
              color={Colors.primary}
              style={{ marginBottom: 8 }}
            />
            <Text style={styles.metricsTitle}>INTERACTION_METRICS</Text>
            <Text style={styles.metricsSubtitle}>
              TOTAL SESSIONS: {sessions?.length ?? 0}
            </Text>
          </GlassPanel>
        )}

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
    paddingBottom: 120,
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
  centerState: { alignItems: "center", paddingVertical: 40, gap: 12 },
  stateText: {
    ...Typography.labelSm,
    color: Colors.primaryFixedDim,
    textTransform: "uppercase",
    letterSpacing: 3,
    fontSize: 11,
    opacity: 0.7,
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
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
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
