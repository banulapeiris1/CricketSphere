import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useAppTheme } from '../hooks/useAppTheme';
import { OfflineBanner } from './OfflineBanner';

type Props = {
  children: ReactNode;
  // Screens under a navigator header only need the side and bottom edges.
  edges?: Edge[];
};

export function ScreenContainer({ children, edges = ['left', 'right'] }: Props) {
  const { colors, spacing } = useAppTheme();
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.root, { backgroundColor: colors.background, padding: spacing.md }]}
    >
      <OfflineBanner />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
