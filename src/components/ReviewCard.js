import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { wp, hp, fp } from '../Utils/responsive';

const ReviewCard = ({ name, rating = 5, reviewText, avatar }) => (
  <View style={styles.card}>
    {/* Avatar + Name + Stars */}
    <View style={styles.header}>
      <View style={styles.avatarWrap}>
        {avatar ? (
          <Image source={avatar} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]} />
        )}
      </View>
      <View style={styles.headerInfo}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.stars}>
          {'★'.repeat(rating)}
          {'☆'.repeat(5 - rating)}
        </Text>
      </View>
    </View>

    {/* Review text */}
    {reviewText ? (
      <Text style={styles.reviewText}>{reviewText}</Text>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    paddingVertical: hp(12),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    overflow: 'hidden',
    marginRight: wp(10),
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    backgroundColor: '#D4A574',
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: fp(14),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    marginBottom: hp(2),
  },
  stars: {
    fontSize: fp(12),
    color: '#FFB300',
    letterSpacing: wp(1),
  },
  reviewText: {
    marginTop: hp(8),
    fontSize: fp(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    lineHeight: fp(18),
  },
});

export default memo(ReviewCard);
