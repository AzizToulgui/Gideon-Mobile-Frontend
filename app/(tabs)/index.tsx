import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Colors, Typography, Spacing } from "@/constants/theme";

const { width: W } = Dimensions.get("window");

type VoiceState = "idle" | "listening" | "processing" | "speaking";

export default function VoiceScreen() {
  const insets = useSafeAreaInsets();
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [transcription, setTranscription] = useState("");

  const bgRing1 = useRef(new Animated.Value(0)).current;
  const bgRing2 = useRef(new Animated.Value(0)).current;
  const outerRing = useRef(new Animated.Value(0)).current;
  const midRing = useRef(new Animated.Value(0)).current;
  const innerRing = useRef(new Animated.Value(0)).current;
  const orbScale = useRef(new Animated.Value(1)).current;
  const dotOpacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(bgRing1, {
        toValue: 1,
        duration: 60000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(bgRing2, {
        toValue: 1,
        duration: 120000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(outerRing, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(midRing, {
        toValue: 1,
        duration: 15000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.timing(innerRing, {
        toValue: 1,
        duration: 10000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(orbScale, {
          toValue: 1.07,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(orbScale, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const bgSpin1 = bgRing1.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const bgSpin2 = bgRing2.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });
  const outerSpin = outerRing.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const midSpin = midRing.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });
  const innerSpin = innerRing.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const handleOrb = () => {
    if (voiceState === "idle") {
      setVoiceState("listening");
      setTranscription("Capturing input...");
      setTimeout(() => {
        setVoiceState("processing");
        setTranscription(
          'Your message: "Initiate core sequence and analyze historical temporal data."',
        );
        setTimeout(() => {
          setVoiceState("speaking");
          setTimeout(() => {
            setTranscription(
              "Gideon: Data synthesized. Projected outcome matches previous temporal variance within 0.04% margin. Sequence initiation recommended.",
            );
          }, 500);
          setTimeout(() => {
            setVoiceState("idle");
          }, 5000);
        }, 1200);
      }, 2500);
    } else if (voiceState === "listening") {
      setVoiceState("idle");
      setTranscription("");
    }
  };

  const statusLabel = {
    idle: "TALKING TO GIDEON",
    listening: "LISTENING...",
    processing: "GIDEON PROCESSING",
    speaking: "GIDEON SPEAKING",
  }[voiceState];
  const statusSub = {
    idle: "System Online // Ready for Input",
    listening: "Processing audio stream...",
    processing: "Analyzing temporal data...",
    speaking: "Transmitting via neural link",
  }[voiceState];
  const micIcon: any =
    voiceState === "listening"
      ? "graphic-eq"
      : voiceState === "speaking"
        ? "record-voice-over"
        : voiceState === "processing"
          ? "pending"
          : "mic";
  const orbColor =
    voiceState === "speaking"
      ? Colors.primaryContainer
      : voiceState === "listening"
        ? "#00e5f0"
        : Colors.primaryFixedDim;

  const RING_OUTER = 260;
  const RING_MID = Math.round(RING_OUTER * 0.85);
  const RING_INNER = Math.round(RING_OUTER * 0.7);
  const ORB = 140;

  return (
    <View style={styles.container}>
      {/* Background orbital rings */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Animated.View
            style={[
              styles.bgRing,
              {
                width: W * 1.6,
                height: W * 1.6,
                borderRadius: W * 0.8,
                transform: [{ rotate: bgSpin1 }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.bgRing,
              {
                width: W * 2.2,
                height: W * 2.2,
                borderRadius: W * 1.1,
                opacity: 0.05,
                transform: [{ rotate: bgSpin2 }],
              },
            ]}
          />
        </View>
      </View>

      {/* TopAppBar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <View style={styles.topBarLeft}>
          <MaterialIcons name="hub" size={22} color={Colors.primary} />
          <Text style={styles.topBarTitle}>GIDEON</Text>
        </View>
        <TouchableOpacity style={styles.topBarBtn}>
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
        {/* Status */}
        <View style={styles.statusSection}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusLabel}>{statusLabel}</Text>
          </View>
          <View style={styles.statusSubRow}>
            <Animated.View
              style={[styles.statusDot, { opacity: dotOpacity }]}
            />
            <Text style={styles.statusSubtext}>{statusSub}</Text>
          </View>
        </View>

        {/* Orb */}
        <TouchableOpacity
          style={{
            width: RING_OUTER,
            height: RING_OUTER,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={handleOrb}
          activeOpacity={0.85}
        >
          <Animated.View
            style={[
              styles.ring,
              {
                width: RING_OUTER,
                height: RING_OUTER,
                borderRadius: RING_OUTER / 2,
                transform: [{ rotate: outerSpin }],
              },
            ]}
          >
            <View style={styles.ringDotTop} />
          </Animated.View>
          <Animated.View
            style={[
              styles.ring,
              {
                width: RING_MID,
                height: RING_MID,
                borderRadius: RING_MID / 2,
                borderColor: "rgba(0,219,233,0.2)",
                transform: [{ rotate: midSpin }],
              },
            ]}
          >
            <View
              style={[
                styles.ringDotTop,
                {
                  backgroundColor: Colors.primary,
                  opacity: 0.5,
                  top: undefined,
                  bottom: -3,
                },
              ]}
            />
          </Animated.View>
          <Animated.View
            style={[
              styles.ring,
              {
                width: RING_INNER,
                height: RING_INNER,
                borderRadius: RING_INNER / 2,
                borderColor: "rgba(0,219,233,0.1)",
                transform: [{ rotate: innerSpin }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.orbCore,
              {
                width: ORB,
                height: ORB,
                borderRadius: ORB / 2,
                backgroundColor: orbColor,
                shadowColor: orbColor,
                transform: [{ scale: orbScale }],
              },
            ]}
          >
            <MaterialIcons
              name={micIcon}
              size={52}
              color={Colors.surfaceContainerLowest}
            />
          </Animated.View>
        </TouchableOpacity>

        {/* Wave bars when listening */}
        {voiceState === "listening" && (
          <View style={styles.waveRow}>
            {[2, 5, 3.5, 7, 4, 6, 2.5, 4.5, 3].map((h, i) => (
              <View key={i} style={[styles.waveBar, { height: h * 4 }]} />
            ))}
          </View>
        )}

        {/* Transcription card */}
        <GlassPanel style={styles.card}>
          <Text style={styles.cardLabel}>TRANSCRIPTION FEED</Text>
          <View style={{ minHeight: 80, justifyContent: "center" }}>
            <Text style={styles.cardText}>
              {transcription || "Waiting for input..."}
            </Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.dataText}>LATENCY: 14ms</Text>
            <Text style={styles.dataText}>SIG-STRENGTH: 98%</Text>
          </View>
        </GlassPanel>

        <TouchableOpacity>
          <Text style={styles.replayText}>REPLAY LAST MESSAGE</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  bgRing: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(0, 219, 233, 0.08)",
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
    color: Colors.primary,
    letterSpacing: 4,
    textTransform: "uppercase",
    fontSize: 15,
    fontWeight: "600",
  },
  topBarBtn: { padding: 6 },
  scroll: {
    alignItems: "center",
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 20,
    gap: 28,
  },
  statusSection: { alignItems: "center", gap: 8 },
  statusBadge: {
    borderWidth: 1,
    borderColor: "rgba(0,219,233,0.3)",
    backgroundColor: "rgba(0,240,255,0.08)",
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  statusLabel: {
    ...Typography.labelSm,
    color: Colors.primary,
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  statusSubRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  statusSubtext: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    opacity: 0.6,
    fontSize: 11,
  },
  ring: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.05)",
  },
  ringDotTop: {
    position: "absolute",
    top: -3,
    left: "50%",
    marginLeft: -3,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.primaryFixedDim,
    shadowColor: Colors.primaryFixedDim,
    shadowRadius: 6,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 0 },
  },
  orbCore: {
    alignItems: "center",
    justifyContent: "center",
    shadowRadius: 36,
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 0 },
    elevation: 20,
  },
  waveRow: { flexDirection: "row", alignItems: "center", gap: 4, height: 36 },
  waveBar: { width: 3, borderRadius: 2, backgroundColor: Colors.primary },
  card: { width: "100%", padding: 20, gap: 12 },
  cardLabel: {
    ...Typography.labelSm,
    color: Colors.primary,
    opacity: 0.5,
    textTransform: "uppercase",
    letterSpacing: 3,
    fontSize: 10,
  },
  cardText: { ...Typography.bodyMd, color: Colors.onSurface, lineHeight: 26 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.05)",
    paddingTop: 12,
  },
  dataText: {
    ...Typography.dataNum,
    color: "rgba(0,219,233,0.7)",
    fontSize: 11,
    textTransform: "uppercase",
  },
  replayText: {
    ...Typography.labelSm,
    color: Colors.primary,
    opacity: 0.7,
    textTransform: "uppercase",
    letterSpacing: 3,
    textAlign: "center",
  },
});
