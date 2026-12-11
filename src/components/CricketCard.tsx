import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { memo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CricketItem } from '../features/cricket/cricket.types';
import { useAppTheme } from '../hooks/useAppTheme';
import { FavouriteButton } from './FavouriteButton';

export const fallbackIcon = { team: 'flag', player: 'user', competition: 'award' } as const;

type Props = {
  item: CricketItem;
  onPress: (item: CricketItem) => void;
  // Adds a heart next to the card. It sits beside the open-button rather than
  // inside it, so screen readers can reach both.
  showFavourite?: boolean;
};

function CricketCardBase({ item, onPress, showFavourite = false }: Props) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderRadius: radius.md, paddingRight: spacing.xs },
      ]}
    >
      <Pressable
        onPress={() => onPress(item)}
        accessibilityRole="button"
        accessibilityLabel={`Open ${item.title}`}
        accessibilityHint={item.subtitle}
        style={({ pressed }) => [
          styles.open,
          { padding: spacing.md, gap: spacing.md, opacity: pressed ? 0.7 : 1 },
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
        {showFavourite ? null : <Feather name="chevron-right" size={20} color={colors.textMuted} />}
      </Pressable>
      {showFavourite ? <FavouriteButton item={item} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 72 },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  media: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  image: { width: 44, height: 32, borderRadius: 4 },
  text: { flex: 1, gap: 2 },
});

export const CricketCard = memo(CricketCardBase);
