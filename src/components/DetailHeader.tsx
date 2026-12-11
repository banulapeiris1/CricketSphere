import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { useState, type ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';

type Props = {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  icon: ComponentProps<typeof Feather>['name'];
};

export function DetailHeader({ title, subtitle, imageUrl, icon }: Props) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.root, { gap: spacing.sm, paddingVertical: spacing.lg }]}>
      <View style={[styles.media, { backgroundColor: colors.surface, borderRadius: radius.lg }]}>
        {imageUrl && !failed ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            contentFit="contain"
            onError={() => setFailed(true)}
            accessibilityLabel={`${title} picture`}
          />
        ) : (
          <Feather name={icon} size={44} color={colors.primary} />
        )}
      </View>
      <Text
        style={[typography.h2, styles.center, { color: colors.text }]}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {subtitle ? (
        <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center' },
  media: {
    width: 112,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: { width: 112, height: 112 },
  center: { textAlign: 'center' },
});
