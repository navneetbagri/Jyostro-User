import React, { memo, useCallback } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';

const KitItemGrid = ({ items, onRemove }) => (
  <View style={styles.grid}>
    {items.map(item => (
      <KitItemCard key={item.id} item={item} onRemove={onRemove} />
    ))}
  </View>
);

const KitItemCard = memo(({ item, onRemove }) => {
  const handleRemove = useCallback(() => {
    onRemove?.(item.id);
  }, [item.id, onRemove]);

  const imageSource = item?.image
    ? item.image
    : item?.imageUri
      ? { uri: item.imageUri }
      : Assets.poojaIcon;

  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        {imageSource ? (
          <Image source={imageSource} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.imageFallbackText}>
              {String(item?.name || 'K').slice(0, 1).toUpperCase()}
            </Text>
          </View>
        )}
        {onRemove && (
          <Pressable
            onPress={handleRemove}
            style={styles.removeBtn}
            hitSlop={8}
          >
            <Text style={styles.removeIcon}>×</Text>
          </Pressable>
        )}
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {item.name.toUpperCase()}
      </Text>
      <Text style={styles.meta} numberOfLines={1}>
        x{item.effective_quantity || item.quantity || 1}
      </Text>
    </View>
  );
});

const CARD_SIZE = wp(100);
const IMAGE_SIZE = wp(82);

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_SIZE,
    alignItems: 'center',
    marginBottom: hp(14),
  },
  imageWrap: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: wp(14),
    overflow: 'hidden',
    backgroundColor: '#F5F0E0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F0E0',
  },
  imageFallbackText: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: bookingTheme.primaryOrange,
  },
  removeBtn: {
    position: 'absolute',
    top: wp(4),
    right: wp(4),
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeIcon: {
    color: '#FFFFFF',
    fontSize: fp(13),
    lineHeight: fp(15),
    fontWeight: '700',
  },
  name: {
    marginTop: hp(6),
    fontFamily: fonts.semiBold,
    fontSize: fp(10),
    color: bookingTheme.navy,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  meta: {
    marginTop: hp(2),
    fontFamily: fonts.medium,
    fontSize: fp(10),
    color: bookingTheme.muted,
    textAlign: 'center',
  },
});

export default memo(KitItemGrid);
