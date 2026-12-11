import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useAppTheme } from '../hooks/useAppTheme';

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
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
