import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

import CustomHeader from '../../../components/CustomHeader';
import SearchBar from '../../../components/SearchBar';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { wp, hp, fp } from '../../../Utils/responsive';

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [services, setServices] = useState([]);
  const [servicesPage, setServicesPage] = useState(1);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesRefreshing, setServicesRefreshing] = useState(false);
  const [servicesLoadingMore, setServicesLoadingMore] = useState(false);
  const [servicesHasMore, setServicesHasMore] = useState(true);
  const [servicesError, setServicesError] = useState('');

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const loadServices = useCallback(async ({ page = 1, refresh = false } = {}) => {
    if (page === 1) {
      setServicesLoading(!refresh);
      setServicesRefreshing(refresh);
    } else {
      setServicesLoadingMore(true);
    }
    try {
      setServicesError('');
      const response = await getRequest(endpoint.GET_POOJA_LIST, {
        params: { per_page: 15, page },
      });
      const fetchedServices = Array.isArray(response?.data?.services)
        ? response.data.services
        : [];
      setServices(prev =>
        page === 1 ? fetchedServices : [...prev, ...fetchedServices],
      );
      setServicesPage(page);
      setServicesHasMore(fetchedServices.length >= 15);
    } catch (apiError) {
      setServicesError(
        apiError?.message || 'Failed to load services. Pull to refresh.',
      );
    } finally {
      setServicesLoading(false);
      setServicesRefreshing(false);
      setServicesLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadServices({ page: 1 });
  }, [loadServices]);

  const onLoadMoreServices = useCallback(() => {
    if (servicesLoading || servicesLoadingMore || !servicesHasMore) {
      return;
    }
    loadServices({ page: servicesPage + 1 });
  }, [loadServices, servicesHasMore, servicesLoading, servicesLoadingMore, servicesPage]);

  const onRefreshServices = useCallback(() => {
    loadServices({ page: 1, refresh: true });
  }, [loadServices]);

  const filteredServices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) {
      return services;
    }
    return services.filter(service =>
      String(service?.name || '')
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [search, services]);

  const pandits = [
    {
      id: 'p1',
      name: 'Pandit Ram Sharma',
      image: Assets.homeCard,
      specializations: ['Vasthu consultation', 'Karma Kand', 'Hawan', 'Graha Shanti', 'Navagraha Pooja'],
      languages: ['English', 'Hindi', 'Sanskrit', 'Marathi'],
      experience: 8,
      rating: 5,
      verified: true,
    },
    {
      id: 'p2',
      name: 'Pan. Gajanand  Sharma',
      image: Assets.homeCard,
      specializations: ['Grah Santi Pujan', 'Hawan', 'Navgraha', 'Vastu'],
      languages: ['Kannada', 'English', 'Hindi', 'Tamil'],
      experience: 10,
      rating: 5,
      verified: true,
    },
    {
      id: 'p3',
      name: 'Pan. Rameshawar',
      image: Assets.homeCard,
      specializations: ['Life Astrology', 'Planetary Aspects', 'Kundli', 'Muhurat'],
      languages: ['English', 'Hindi', 'Telugu'],
      experience: 13,
      rating: 5,
      verified: true,
    },
    {
      id: 'p4',
      name: 'Pan. Dinesh Sharma',
      image: Assets.homeCard,
      specializations: ['Dukan Pujan', 'Numerology', 'Vasthu', 'Hawan'],
      languages: ['English', 'Hindi', 'Gujarati'],
      experience: 20,
      rating: 5,
      verified: true,
    },
    {
      id: 'p5',
      name: 'Pan. Dinesh Sharma',
      image: Assets.homeCard,
      specializations: ['Dukan Pujan', 'Numerology', 'Vasthu', 'Hawan'],
      languages: ['English', 'Hindi', 'Gujarati'],
      experience: 20,
      rating: 5,
      verified: true,
    },
  ];

  const shoppingKits = useMemo(
    () => [
      { id: 'kit1', title: 'Grah Prvesh', bg: '#FFF8E1' },
      { id: 'kit2', title: 'Bhagabat\nkatha', bg: '#FFF3E0' },
      { id: 'kit3', title: 'Santoshi mata\nkatha', bg: '#FFF0E0' },
      { id: 'kit4', title: 'Pooja kit', bg: '#FFF8E1' },
    ],
    []
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <CustomHeader
        title="Pandit ji"
        onMenuPress={openMenu}
        onProfilePress={goProfile}
        backgroundColor={colors.primaryLight}
      />
      {/* ── Search ── */}
       <SearchBar
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
       

        {/* ── Book Havan Banner ── */}
        <LinearGradient
          colors={['#FFA87D', '#F58047']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.bookCard}
        >
          <View style={styles.bookLeft}>
            <Text style={styles.bookTitle}>Book Havan</Text>
            <Text style={styles.bookSub}>
              Complete havan and complete your wishes
            </Text>
            <TouchableOpacity
              style={styles.bookBtn}
              activeOpacity={0.8}
              onPress={() => { }}
            >
              <Text style={styles.bookBtnText}>Book Now  →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bookRight}>
            <Image source={Assets.homeCard} style={styles.panditImage} />
          </View>
        </LinearGradient>

        {/* ── Services ── */}
        <SectionHeader
          title="Services"
          onArrowPress={() => navigation.navigate(SCREEN_NAMES.pooja)}
        />
        <FlatList
          data={filteredServices}
          keyExtractor={item => String(item.id)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalListContent}
          onEndReachedThreshold={0.6}
          onEndReached={onLoadMoreServices}
          refreshing={servicesRefreshing}
          onRefresh={onRefreshServices}
          ListEmptyComponent={
            servicesLoading ? (
              <View style={styles.servicesEmpty}>
                <ActivityIndicator color={colors.primary} />
              </View>
            ) : (
              <View style={styles.servicesEmpty}>
                <Text style={styles.servicesEmptyText}>No services found</Text>
                {servicesError ? (
                  <Text style={styles.servicesErrorText}>{servicesError}</Text>
                ) : null}
              </View>
            )
          }
          ListFooterComponent={
            servicesLoadingMore ? (
              <View style={styles.servicesFooter}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : null
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate(SCREEN_NAMES.pooja, {
                  screen: SCREEN_NAMES.serviceDetail,
                  params: { serviceId: item.id },
                })
              }
            >
              {item?.service_image ? (
                <Image
                  source={{ uri: item.service_image }}
                  style={styles.serviceImage}
                />
              ) : (
                <View style={styles.serviceIcon} />
              )}
              <Text style={styles.serviceTitle} numberOfLines={2}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* ── Pandit ji ── */}
        <SectionHeader
          title="Pandit ji"
          onArrowPress={() => navigation.navigate(SCREEN_NAMES.panditList)}
        />
        <FlatList
          data={pandits}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalListContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.panditCard, { backgroundColor: item.bg }]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate(SCREEN_NAMES.panditDetail, { pandit: item })}
            >
              <View style={styles.panditAvatar} />
              <Text style={styles.panditName} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* ── Shopping Kit ── */}
        <SectionHeader title="Shopping Kit" />
        <FlatList
          data={shoppingKits}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalListContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.kitCard, { backgroundColor: item.bg }]}
              activeOpacity={0.85}
              onPress={() => { }}
            >
              <View style={styles.kitImage} />
              <Text style={styles.kitTitle} numberOfLines={2}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

/* ── Section Header ── */
const SectionHeader = ({ title, onArrowPress }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <TouchableOpacity activeOpacity={0.6} onPress={onArrowPress}>
      <Text style={styles.sectionArrow}>→</Text>
    </TouchableOpacity>
  </View>
);

/* ─────────── Styles ─────────── */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primaryLight,
  },

  /* ── Scroll ── */
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: wp(14),
    paddingBottom: hp(10),
  },
  bottomSpacer: {
    height: hp(24),
  },

  /* ── Search ── */
  searchBar: {
    margin: hp(14),
  },

  /* ── Book Havan Banner ── */
  bookCard: {
    marginTop: hp(16),
    borderRadius: wp(18),
    padding: wp(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  bookLeft: {
    flex: 1,
    paddingRight: wp(12),
  },
  bookTitle: {
    fontSize: fp(26),
    fontFamily: fonts.bold,
    color: colors.white,
    letterSpacing: 0.3,
  },
  bookSub: {
    marginTop: hp(6),
    fontSize: fp(13),
    color: 'rgba(255,255,255,0.9)',
    fontFamily: fonts.regular,
    lineHeight: fp(18),
    maxWidth: wp(200),
  },
  bookBtn: {
    marginTop: hp(12),
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: hp(10),
    paddingHorizontal: wp(16),
    borderRadius: wp(12),
    alignSelf: 'flex-start',
  },
  bookBtnText: {
    color: colors.white,
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
  },
  bookRight: {
    width: wp(110),
    height: hp(100),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookImagePlaceholder: {
    width: wp(100),
    height: hp(90),
    borderRadius: wp(16),
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  /* ── Section Header ── */
  sectionHeader: {
    marginTop: hp(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: fp(17),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    flex: 1,
  },
  sectionArrow: {
    color: colors.primary,
    fontSize: fp(20),
    paddingRight: wp(2),
    fontFamily: fonts.bold,
  },
  horizontalListContent: {
    paddingTop: hp(10),
    paddingBottom: hp(6),
  },

  /* ── Service Cards ── */
  serviceCard: {
    width: wp(80),
    backgroundColor: '#FFF3E7',
    borderRadius: wp(14),
    padding: wp(10),
    marginRight: wp(14),
    alignItems: 'center',
  },
  serviceIcon: {
    width: wp(56),
    height: wp(56),
    borderRadius: wp(28),
    backgroundColor: '#F5A55B',
    marginBottom: hp(8),
  },
  serviceImage: {
    width: wp(56),
    height: wp(56),
    borderRadius: wp(28),
    marginBottom: hp(8),
    backgroundColor: '#F5A55B',
  },
  serviceTitle: {
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    fontSize: fp(11),
    textAlign: 'center',
    lineHeight: fp(14),
  },
  servicesEmpty: {
    justifyContent: 'center',
    alignItems: 'center',
    width: wp(110),
    minHeight: hp(90),
  },
  servicesEmptyText: {
    color: colors.textSecondary,
    fontFamily: fonts.medium,
    fontSize: fp(12),
    textAlign: 'center',
  },
  servicesFooter: {
    width: wp(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  servicesErrorText: {
    marginTop: hp(6),
    color: colors.errorOnDarkPanel,
    fontFamily: fonts.medium,
    fontSize: fp(11),
    textAlign: 'center',
  },

  /* ── Pandit Cards ── */
  panditCard: {
    width: wp(80),
    borderRadius: wp(14),
    paddingVertical: hp(10),
    paddingHorizontal: wp(8),
    marginRight: wp(14),
    alignItems: 'center',
  },
  panditAvatar: {
    width: wp(60),
    height: wp(60),
    borderRadius: wp(30),
    backgroundColor: '#D4A574',
    marginBottom: hp(8),
  },
  panditName: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    fontSize: fp(11),
  },

  /* ── Shopping Kit Cards ── */
  kitCard: {
    width: wp(90),
    borderRadius: wp(14),
    padding: wp(8),
    marginRight: wp(14),
    alignItems: 'center',
  },
  kitImage: {
    width: wp(72),
    height: wp(72),
    borderRadius: wp(10),
    backgroundColor: 'rgba(210,160,100,0.35)',
    marginBottom: hp(8),
  },
  kitTitle: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    fontSize: fp(11),
    lineHeight: fp(14),
  },
  panditImage: {
    height: hp(200),
    width: wp(150),
    resizeMode: 'contain',
  },
});

export default HomeScreen;
