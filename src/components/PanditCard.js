import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { wp, hp, fp } from '../Utils/responsive';

const MAX_VISIBLE_SPECIALIZATIONS = 2;
const MAX_VISIBLE_LANGUAGES = 2;

const PanditCard = ({
  name,
  image,
  specializations = [],
  languages = [],
  experience,
  rating = 5,
  verified = true,
  onPress,
}) => {
  const visibleSpecs = specializations.slice(0, MAX_VISIBLE_SPECIALIZATIONS);
  const extraSpecs = specializations.length - MAX_VISIBLE_SPECIALIZATIONS;

  const visibleLangs = languages.slice(0, MAX_VISIBLE_LANGUAGES);
  const extraLangs = languages.length - MAX_VISIBLE_LANGUAGES;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {/* ── Left: Photo + Rating ── */}
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingStar}>★</Text>
          <Text style={styles.ratingText}>{rating}</Text>
        </View>
      </View>

      {/* ── Right: Info ── */}
      <View style={styles.info}>
        {/* Name + Verified */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {verified && (
            <MaterialCommunityIcons
              name="check-decagram"
              size={fp(18)}
              color="#4CAF50"
              style={styles.verifiedIcon}
            />
          )}
        </View>

        {/* Specializations */}
        <View style={styles.detailRow}>
          <MaterialCommunityIcons
            name="om"
            size={fp(14)}
            color={colors.textSecondary}
            style={styles.detailIcon}
          />
          <Text style={styles.detailText} numberOfLines={1}>
            {visibleSpecs.join(', ')}
          </Text>
          {extraSpecs > 0 && (
            <Text style={styles.moreText}> +{extraSpecs} more</Text>
          )}
        </View>

        {/* Languages */}
        <View style={styles.detailRow}>
          <MaterialCommunityIcons
            name="translate"
            size={fp(14)}
            color={colors.textSecondary}
            style={styles.detailIcon}
          />
          <Text style={styles.detailText} numberOfLines={1}>
            {visibleLangs.join(', ')}
          </Text>
          {extraLangs > 0 && (
            <Text style={styles.moreText}> +{extraLangs} more</Text>
          )}
        </View>

        {/* Experience */}
        <View style={styles.detailRow}>
          <MaterialCommunityIcons
            name="calendar-clock"
            size={fp(14)}
            color={colors.textSecondary}
            style={styles.detailIcon}
          />
          <Text style={styles.detailText}>{experience} Years</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: wp(16),
    padding: wp(12),
    marginBottom: hp(14),
    borderLeftWidth: wp(4),
    borderLeftColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(8),
    elevation: 3,
  },

  /* ── Image ── */
  imageContainer: {
    width: wp(100),
    height: hp(120),
    borderRadius: wp(14),
    overflow: 'hidden',
    backgroundColor: '#FFF0E0',
    marginRight: wp(12),
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: hp(6),
    left: wp(6),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: wp(10),
    paddingHorizontal: wp(8),
    paddingVertical: hp(2),
  },
  ratingStar: {
    color: colors.white,
    fontSize: fp(11),
    marginRight: wp(2),
  },
  ratingText: {
    color: colors.white,
    fontSize: fp(11),
    fontFamily: fonts.bold,
  },

  /* ── Info ── */
  info: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: hp(4),
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(6),
  },
  name: {
    fontSize: fp(15),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  verifiedIcon: {
    marginLeft: wp(4),
  },

  /* ── Detail rows ── */
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  detailIcon: {
    marginRight: wp(6),
    width: fp(14),
  },
  detailText: {
    fontSize: fp(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  moreText: {
    fontSize: fp(12),
    fontFamily: fonts.medium,
    color: colors.primary,
  },
});

export default memo(PanditCard);
