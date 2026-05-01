import React, { memo, useCallback } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';

const KitItemRow = ({ item, qty, editable, onAdd, onIncrement, onDecrement }) => {
  const hasQty = qty > 0;
  const imageSource = item?.image
    ? item.image
    : item?.imageUri
      ? { uri: item.imageUri }
      : Assets.poojaIcon;
  return (
    <View style={styles.row}>
      {imageSource ? (
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.imageFallback]}>
          <Text style={styles.imageFallbackText}>
            {String(item?.name || 'K')
              .slice(0, 1)
              .toUpperCase()}
          </Text>
        </View>
      )}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{item.name}</Text>
          {item?.is_mandatory ? (
            <View style={styles.mandatoryBadge}>
              <Text style={styles.mandatoryBadgeText}>MANDATORY</Text>
            </View>
          ) : null}
        </View>
        {item?.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
        ) : null}
        <Text style={styles.price}>₹{item.price} / {item.unit}</Text>
      </View>
      {editable ? (
        hasQty ? (
          <Stepper
            qty={qty}
            itemId={item.id}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        ) : (
          <AddButton itemId={item.id} onAdd={onAdd} />
        )
      ) : (
        hasQty ? (
          <View style={styles.qtyBadge}>
            <Text style={styles.qtyBadgeText}>×{qty}</Text>
          </View>
        ) : null
      )}
    </View>
  );
};

const Stepper = memo(({ qty, itemId, onIncrement, onDecrement }) => {
  const handleInc = useCallback(() => onIncrement(itemId), [itemId, onIncrement]);
  const handleDec = useCallback(() => onDecrement(itemId), [itemId, onDecrement]);

  return (
    <View style={styles.stepper}>
      <Pressable onPress={handleDec} style={styles.stepBtn} hitSlop={6}>
        <Text style={styles.stepBtnText}>−</Text>
      </Pressable>
      <Text style={styles.stepCount}>{qty}</Text>
      <Pressable onPress={handleInc} style={styles.stepBtn} hitSlop={6}>
        <Text style={styles.stepBtnText}>+</Text>
      </Pressable>
    </View>
  );
});

const AddButton = memo(({ itemId, onAdd }) => {
  const handleAdd = useCallback(() => onAdd(itemId), [itemId, onAdd]);

  return (
    <Pressable onPress={handleAdd} style={styles.addBtn}>
      <Text style={styles.addBtnText}>ADD</Text>
    </Pressable>
  );
});

const IMG_SIZE = wp(56);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: bookingTheme.cardWhite,
    borderRadius: wp(14),
    padding: wp(10),
    marginBottom: hp(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.04,
    shadowRadius: wp(3),
    elevation: 1,
  },
  image: {
    width: IMG_SIZE,
    height: IMG_SIZE,
    borderRadius: wp(12),
    backgroundColor: '#F5F0E0',
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageFallbackText: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: bookingTheme.primaryOrange,
  },
  info: {
    flex: 1,
    marginLeft: wp(12),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: wp(6),
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  mandatoryBadge: {
    backgroundColor: '#FFE8D8',
    borderRadius: wp(8),
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
  },
  mandatoryBadgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(9),
    color: bookingTheme.primaryOrange,
  },
  description: {
    marginTop: hp(2),
    fontFamily: fonts.regular,
    fontSize: fp(11),
    color: bookingTheme.muted,
    lineHeight: fp(15),
  },
  price: {
    marginTop: hp(4),
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: bookingTheme.primaryOrange,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5EE',
    borderRadius: wp(20),
    paddingHorizontal: wp(6),
    paddingVertical: hp(4),
  },
  stepBtn: {
    width: wp(28),
    height: wp(28),
    borderRadius: wp(14),
    backgroundColor: bookingTheme.primaryOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(16),
    lineHeight: fp(18),
  },
  stepCount: {
    minWidth: wp(28),
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: bookingTheme.navy,
  },
  addBtn: {
    backgroundColor: bookingTheme.primaryOrange,
    borderRadius: wp(18),
    paddingHorizontal: wp(18),
    paddingVertical: hp(8),
  },
  addBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.white,
  },
  qtyBadge: {
    backgroundColor: '#FFF0E5',
    borderRadius: wp(12),
    paddingHorizontal: wp(12),
    paddingVertical: hp(6),
  },
  qtyBadgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: bookingTheme.primaryOrange,
  },
});

export default memo(KitItemRow);
