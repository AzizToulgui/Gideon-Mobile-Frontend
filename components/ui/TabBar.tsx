import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Colors } from "@/constants/theme";

const TABS = [
  { name: "history", icon: "history", label: "HISTORY" },
  { name: "index", icon: "mic", label: "VOICE" },
  { name: "chat", icon: "chat", label: "CHAT" },
  { name: "profile", icon: "person", label: "PROFILE" },
] as const;

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, 16) + 8 }]}
    >
      <View style={styles.pill}>
        {/* Corner brackets — top-left */}

        {state.routes.map((route, i) => {
          const tab = TABS[i];
          const focused = state.index === i;
          const iconColor = focused
            ? Colors.primaryFixedDim
            : "rgba(185,202,203,0.38)";

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tab}
              onPress={() => !focused && navigation.navigate(route.name)}
              activeOpacity={0.6}
            >
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <MaterialIcons name={tab.icon} size={28} color={iconColor} />
              </View>
              <Text
                style={[
                  styles.label,
                  {
                    color: focused
                      ? Colors.primaryFixedDim
                      : "rgba(185,202,203,0.32)",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 20,
    right: 20,
    alignItems: "center",
  },
  pill: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "rgba(9, 15, 33, 0.92)",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.22)",
    paddingVertical: 10,
    paddingHorizontal: 8,
    ...Platform.select({
      ios: {
        shadowColor: Colors.primaryFixedDim,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 24,
      },
      android: {
        elevation: 24,
      },
    }),
  },
  bracket: {
    position: "absolute",
    width: 10,
    height: 10,
    borderColor: Colors.primaryFixedDim,
    opacity: 0.6,
  },
  tl: {
    top: 6,
    left: 6,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderTopLeftRadius: 4,
  },
  tr: {
    top: 6,
    right: 6,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderTopRightRadius: 4,
  },
  bl: {
    bottom: 6,
    left: 6,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
    borderBottomLeftRadius: 4,
  },
  br: {
    bottom: 6,
    right: 6,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderBottomRightRadius: 4,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  iconWrap: {
    width: 48,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    position: "relative",
  },
  iconWrapActive: {
    backgroundColor: "rgba(0,219,233,0.1)",
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.2)",
  },
  label: {
    fontSize: 9,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
});
