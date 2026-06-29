import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';

interface GlassPanelProps {
  children: React.ReactNode;
  style?: ViewStyle;
  brackets?: boolean;
}

export function GlassPanel({ children, style, brackets = true }: GlassPanelProps) {
  return (
    <View style={[styles.panel, style]}>
      {brackets && (
        <>
          <View style={[styles.bracket, styles.tl]} />
          <View style={[styles.bracket, styles.tr]} />
          <View style={[styles.bracket, styles.bl]} />
          <View style={[styles.bracket, styles.br]} />
        </>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: 'rgba(25, 31, 49, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(0, 219, 233, 0.15)',
  },
  bracket: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderColor: '#00dbe9',
  },
  tl: { top: -1, left: -1, borderTopWidth: 2, borderLeftWidth: 2 },
  tr: { top: -1, right: -1, borderTopWidth: 2, borderRightWidth: 2 },
  bl: { bottom: -1, left: -1, borderBottomWidth: 2, borderLeftWidth: 2 },
  br: { bottom: -1, right: -1, borderBottomWidth: 2, borderRightWidth: 2 },
});
