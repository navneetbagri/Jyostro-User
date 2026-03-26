import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

import RatingOverview from '../../../components/RatingOverview';
import ReviewCard from '../../../components/ReviewCard';
import { goBack, navigate } from '../../../Navigation/NavigationService';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { wp, hp, fp } from '../../../Utils/responsive';

const HEADER_HEIGHT = hp(56);

/* ── Mock reviews ── */
const REVIEWS = [
  {
    id: 'r1',
    name: 'Anonymous',
    rating: 5,
    reviewText: 'Amazing astrologer mostly all doubts are clear.',
  },
  {
    id: 'r2',
    name: 'Dishesh',
    rating: 5,
    reviewText:
      'Astrologer  gently answered to my questions and shared remedial advise which would create good vibes for marital prosperity with my husband',
  },
  {
    id: 'r3',
    name: 'Ravi',
    rating: 4,
    reviewText:
      'He has revealed the problems and gave solutions to come out of it',
  },
];

const SIMILAR_CONSULTANTS = [
  { id: 's1', name: 'Acharya', image: Assets.homeCard },
  { id: 's2', name: 'Dharmik', image: Assets.homeCard },
  { id: 's3', name: 'Sujoy sen', image: Assets.homeCard },
];

const RATING_DISTRIBUTION = { 5: 280, 4: 45, 3: 15, 2: 5, 1: 3 };

/* ── Profile Card (top section) ── */
const ProfileCard = ({ pandit }) => (
  <View style={styles.profileCard}>
    {/* Photo */}
    <View style={styles.photoContainer}>
      <Image source={pandit.image} style={styles.photo} />
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingStar}>★</Text>
        <Text style={styles.ratingBadgeText}>{pandit.rating}</Text>
      </View>
    </View>

    {/* Info beside photo */}
    <View style={styles.profileInfo}>
      <View style={styles.nameRow}>
        <Text style={styles.profileName}>{pandit.name}</Text>
        {pandit.verified && (
          <MaterialDesignIcons
            name="check-decagram"
            size={fp(16)}
            color="#4CAF50"
            style={{ marginLeft: wp(4) }}
          />
        )}
      </View>
      <Text style={styles.profileSpecs} numberOfLines={2}>
        {pandit.specializations?.join(', ')}
      </Text>
      <Text style={styles.profileLangs}>
        {pandit.languages?.join(', ')}
      </Text>
      <Text style={styles.profileExp}>{pandit.experience} yrs</Text>
    </View>
  </View>
);

/* ── Expert Banner ── */
const ExpertBanner = ({ expertise = [] }) => (
  <View style={styles.expertBanner}>
    <Text style={styles.expertLabel}>Expert:</Text>
    <Text style={styles.expertText}>{expertise.join(', ')}</Text>
  </View>
);

/* ── About Me Section ── */
const AboutSection = ({ aboutText }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.aboutSection}>
      <Text style={styles.sectionTitle}>About me</Text>
      <Text
        style={styles.aboutText}
        numberOfLines={expanded ? undefined : 4}
      >
        {aboutText}
      </Text>
      <TouchableOpacity
        onPress={() => setExpanded((prev) => !prev)}
        activeOpacity={0.6}
      >
        <Text style={styles.seeMore}>
          {expanded ? 'See less' : 'See more'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

/* ── Similar Consultant Item ── */
const SimilarItem = ({ item, onPress }) => (
  <TouchableOpacity
    style={styles.similarItem}
    activeOpacity={0.8}
    onPress={onPress}
  >
    <View style={styles.similarImageWrap}>
      <Image source={item.image} style={styles.similarImage} />
    </View>
    <Text style={styles.similarName} numberOfLines={1}>
      {item.name}
    </Text>
  </TouchableOpacity>
);

/* ══════════════════════════════════════ */
/*            MAIN SCREEN                */
/* ══════════════════════════════════════ */
const PanditDetailScreen = ({ route }) => {
  const pandit = route?.params?.pandit ?? {
    id: 'p1',
    name: 'Pandit Ram Sharma',
    image: Assets.homeCard,
    specializations: ['Numerology', 'Planetary Transit'],
    languages: ['English', 'Hindi'],
    experience: 8,
    rating: 5,
    verified: true,
  };

  const aboutText =
    'Lorem ipsum dolor sit amet consectetur. Massa cras in dictum tempus scelerisque elit. Lectus lectus molsi aliquam nam facilisis vulputate. Tristique dictumst nunc felis bibendum nunc facilisis in ullamcorper vivamus. Sed venenatis sapien mattis vulputate tempor. Scelerisque.';

  const expertise = ['Karmkand', 'Grahparvesh Puja', 'Bhagawat Katha'];

  const keyExtractor = useCallback((item) => item.id, []);

  const renderHeader = useCallback(
    () => (
      <>
        {/* Profile Card */}
        <ProfileCard pandit={pandit} />

        {/* Expert Banner */}
        <ExpertBanner expertise={expertise} />

        {/* About Me */}
        <AboutSection aboutText={aboutText} />

        {/* Rating Overview */}
        <View style={styles.ratingSection}>
          <RatingOverview
            averageRating={pandit.rating}
            totalRatings={348}
            distribution={RATING_DISTRIBUTION}
          />
        </View>

        {/* Reviews Title (implicit via the FlatList items below) */}
      </>
    ),
    [pandit, expertise, aboutText],
  );

  const renderReview = useCallback(
    ({ item }) => (
      <ReviewCard
        name={item.name}
        rating={item.rating}
        reviewText={item.reviewText}
      />
    ),
    [],
  );

  const renderFooter = useCallback(
    () => (
      <>
        {/* See All Reviews */}
        <TouchableOpacity style={styles.seeAllRow} activeOpacity={0.6}>
          <Text style={styles.seeAllText}>See all reviews</Text>
          <Text style={styles.seeAllArrow}> →</Text>
        </TouchableOpacity>

        {/* Similar Consultants */}
        <View style={styles.similarSection}>
          <View style={styles.similarHeader}>
            <Text style={styles.sectionTitle}>Check Similar Consultants</Text>
            <MaterialDesignIcons
              name="information"
              size={fp(20)}
              color={colors.primary}
            />
          </View>
          <FlatList
            data={SIMILAR_CONSULTANTS}
            horizontal
            keyExtractor={keyExtractor}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <SimilarItem
                item={item}
                onPress={() =>
                  navigate(SCREEN_NAMES.panditDetail, { pandit: item })
                }
              />
            )}
            contentContainerStyle={styles.similarList}
          />
        </View>

        <View style={{ height: hp(24) }} />
      </>
    ),
    [keyExtractor],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={goBack}
          activeOpacity={0.7}
        >
          <MaterialDesignIcons
            name="arrow-left"
            size={fp(24)}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerAvatarWrap}>
          <View style={styles.headerAvatar} />
        </View>
      </View>

      {/* ── Content ── */}
      <FlatList
        data={REVIEWS}
        keyExtractor={keyExtractor}
        renderItem={renderReview}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

/* ─────────────── Styles ─────────────── */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primaryLight,
  },

  /* ── Header ── */
  header: {
    height: HEADER_HEIGHT,
    backgroundColor: colors.primaryLight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(14),
  },
  backBtn: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(19),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: colors.textPrimary,
    fontFamily: fonts.semiBold,
    fontSize: fp(17),
  },
  headerAvatarWrap: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(19),
    overflow: 'hidden',
    backgroundColor: '#EED9C4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatar: {
    width: wp(34),
    height: wp(34),
    borderRadius: wp(17),
    backgroundColor: '#D4A574',
  },

  /* ── Content ── */
  content: {
    paddingHorizontal: wp(14),
    paddingTop: hp(8),
    paddingBottom: hp(110),
  },

  /* ── Profile Card ── */
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: wp(18),
    padding: wp(16),
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.06,
    shadowRadius: wp(8),
    elevation: 3,
  },
  photoContainer: {
    width: wp(110),
    height: hp(130),
    borderRadius: wp(14),
    overflow: 'hidden',
    backgroundColor: '#FFF0E0',
    marginRight: wp(14),
  },
  photo: {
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
  ratingBadgeText: {
    color: colors.white,
    fontSize: fp(11),
    fontFamily: fonts.bold,
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(4),
  },
  profileName: {
    fontSize: fp(16),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  profileSpecs: {
    fontSize: fp(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginBottom: hp(2),
    lineHeight: fp(17),
  },
  profileLangs: {
    fontSize: fp(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginBottom: hp(2),
  },
  profileExp: {
    fontSize: fp(12),
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    marginTop: hp(2),
  },

  /* ── Expert Banner ── */
  expertBanner: {
    marginTop: hp(14),
    backgroundColor: '#FFF8E1',
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: '#FFD54F',
    paddingVertical: hp(10),
    paddingHorizontal: wp(14),
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  expertLabel: {
    fontSize: fp(13),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginRight: wp(4),
  },
  expertText: {
    fontSize: fp(13),
    fontFamily: fonts.regular,
    color: colors.textPrimary,
    flex: 1,
  },

  /* ── About ── */
  aboutSection: {
    marginTop: hp(18),
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginBottom: hp(8),
  },
  aboutText: {
    fontSize: fp(12),
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    lineHeight: fp(19),
  },
  seeMore: {
    fontSize: fp(13),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: hp(6),
  },

  /* ── Rating Section ── */
  ratingSection: {
    marginTop: hp(18),
  },

  /* ── See All Reviews ── */
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: hp(12),
    marginBottom: hp(8),
  },
  seeAllText: {
    fontSize: fp(13),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  seeAllArrow: {
    fontSize: fp(16),
    fontFamily: fonts.bold,
    color: colors.primary,
  },

  /* ── Similar Consultants ── */
  similarSection: {
    marginTop: hp(18),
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
  similarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(12),
  },
  similarList: {
    paddingTop: hp(4),
  },
  similarItem: {
    alignItems: 'center',
    marginRight: wp(16),
    width: wp(70),
  },
  similarImageWrap: {
    width: wp(60),
    height: wp(60),
    borderRadius: wp(30),
    overflow: 'hidden',
    backgroundColor: '#FFF0E0',
    marginBottom: hp(6),
    borderWidth: 2,
    borderColor: colors.primary,
  },
  similarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  similarName: {
    fontSize: fp(11),
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});

export default PanditDetailScreen;
