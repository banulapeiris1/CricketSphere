import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

type Props = { uri?: string; size?: number; label: string };

export function Avatar({ uri, size = 72, label }: Props) {
  const { colors } = useAppTheme();
  const [failed, setFailed] = useState(false);
  const shape = { width: size, height: size, borderRadius: size / 2 };

  if (uri && !failed) {
    return (
      <Image
        source={{ uri }}
        onError={() => setFailed(true)}
        accessibilityLabel={label}
        style={[shape, { backgroundColor: colors.surface }]}
      />
    );
  }
  return (
    <View
      accessibilityLabel={label}
      style={[styles.fallback, shape, { backgroundColor: colors.surface }]}
    >
      <Feather name="user" size={size / 2} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
});
