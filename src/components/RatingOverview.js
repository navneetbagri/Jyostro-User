import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { wp, hp, fp } from '../Utils/responsive';

const BAR_COLORS = {
  5: '#4CAF50',
  4: '#8BC34A',
  3: '#FFB300',
  2: '#FF9800',
  1: '#F44336',
};

const RatingOverview = ({ averageRating = 5, totalRatings = 0, distribution = {} }) => {
  const maxCount = Math.max(...Object.values(distribution), 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rating overview</Text>

      <View style={styles.body}>
        {/* Left – big rating */}
        <View style={styles.left}>
          <Text style={styles.bigRating}>
            {averageRating}/<Text style={styles.outOf}>5</Text>
          </Text>
          <Text style={styles.stars}>★★★★★</Text>
          <Text style={styles.totalRatings}>{totalRatings} Ratings</Text>
        </View>

        {/* Right – bar chart */}
        <View style={styles.right}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = distribution[star] || 0;
            const widthPercent = (count / maxCount) * 100;
            return (
              <View key={star} style={styles.barRow}>
                <Text style={styles.barLabel}>{star}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${widthPercent}%`,
                        backgroundColor: BAR_COLORS[star],
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: wp(16),
    borderLeftWidth: wp(4),
    borderLeftColor: colors.primary,
    padding: wp(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(8),
    elevation: 3,
  },
  title: {
    fontSize: fp(15),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    marginBottom: hp(12),
  },
  body: {
    flexDirection: 'row',
  },
  left: {
    alignItems: 'center',
    marginRight: wp(20),
    minWidth: wp(80),
  },
  bigRating: {
    fontSize: fp(28),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  outOf: {
    fontSize: fp(18),
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  stars: {
    fontSize: fp(14),
    color: '#FFB300',
    letterSpacing: wp(1),
    marginTop: hp(2),
  },
  totalRatings: {
    fontSize: fp(11),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: hp(4),
  },
  right: {
    flex: 1,
    justifyContent: 'center',
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  barLabel: {
    width: wp(14),
    fontSize: fp(11),
    fontFamily: fonts.medium,
    color: colors.textSecondary,
    textAlign: 'right',
    marginRight: wp(6),
  },
  barTrack: {
    flex: 1,
    height: hp(8),
    borderRadius: hp(4),
    backgroundColor: '#F0F0F0',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: hp(4),
  },
});

export default memo(RatingOverview);
