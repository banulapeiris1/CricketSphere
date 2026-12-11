import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { memo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CricketItem } from '../features/cricket/cricket.types';
import { useAppTheme } from '../hooks/useAppTheme';

export const fallbackIcon = { team: 'flag', player: 'user', competition: 'award' } as const;

type Props = { item: CricketItem; onPress: (item: CricketItem) => void };

function CricketCardBase({ item, onPress }: Props) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${item.title}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          padding: spacing.md,
          gap: spacing.md,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.media}>
        {item.imageUrl && !imageFailed ? (
          // expo-image can draw the API's SVG flags; RN's Image cannot.
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            contentFit="contain"
            onError={() => setImageFailed(true)}
            accessible={false}
          />
        ) : (
          <Feather name={fallbackIcon[item.category]} size={26} color={colors.primary} />
        )}
      </View>
      <View style={styles.text}>
        <Text style={[typography.title, { color: colors.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={2}>
          {item.subtitle}
        </Text>
      </View>
      <Feather name="chevron-right" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 72 },
  media: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  image: { width: 44, height: 32, borderRadius: 4 },
  text: { flex: 1, gap: 2 },
});

export const CricketCard = memo(CricketCardBase);
