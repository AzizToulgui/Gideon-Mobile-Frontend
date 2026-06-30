import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors, Typography, Spacing } from "@/constants/theme";

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      {/* TopAppBar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <View style={styles.topBarLeft}>
          <MaterialIcons name="hub" size={22} color={Colors.primaryFixedDim} />
          <Text style={styles.topBarTitle}>GIDEON</Text>
        </View>
        <MaterialIcons
          name="settings"
          size={22}
          color={Colors.onSurfaceVariant}
        />
      </View>

      <View style={[styles.center, { paddingTop: insets.top + 64 }]}>
        <View style={styles.iconWrap}>
          <MaterialIcons name="chat" size={52} color={Colors.primaryFixedDim} />
        </View>
        <Text style={styles.title}>CHAT MODULE</Text>
        <Text style={styles.subtitle}>Neural uplink pending.</Text>
        <View style={styles.statusRow}>
          <View style={styles.dot} />
          <Text style={styles.statusText}>INITIALIZING...</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 12,
    backgroundColor: "rgba(7, 13, 31, 0.7)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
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
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingBottom: 100 },
  iconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.3)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 20,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 0 },
  },
  title: {
    ...Typography.headlineLgMobile,
    color: Colors.primaryFixedDim,
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    opacity: 0.6,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondaryFixedDim,
  },
  statusText: {
    ...Typography.labelSm,
    color: Colors.secondaryFixedDim,
    textTransform: "uppercase",
    letterSpacing: 3,
    fontSize: 11,
  },
});
