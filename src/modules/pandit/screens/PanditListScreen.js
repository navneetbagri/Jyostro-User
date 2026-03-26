import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SearchBar from '../../../components/SearchBar';
import PanditCard from '../../../components/PanditCard';
import { goBack, navigate } from '../../../Navigation/NavigationService';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { wp, hp, fp } from '../../../Utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const HEADER_HEIGHT = hp(56);

/* ── Mock data matching the screenshot ── */
const PANDIT_DATA = [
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

const PanditListScreen = () => {
  const [search, setSearch] = useState('');

  const keyExtractor = useCallback((item) => item.id, []);

  const renderItem = useCallback(
    ({ item }) => (
      <PanditCard
        name={item.name}
        image={item.image}
        specializations={item.specializations}
        languages={item.languages}
        experience={item.experience}
        rating={item.rating}
        verified={item.verified}
        onPress={() => navigate(SCREEN_NAMES.panditDetail, { pandit: item })}
      />
    ),
    [],
  );

  const ListHeaderComponent = useMemo(
    () => (
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search for pooja services"
        style={styles.searchBar}
      />
    ),
    [search],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.hamburgerBtn}
          onPress={goBack}
          activeOpacity={0.7}
        >
          <MaterialDesignIcons name='arrow-left' size={fp(24)} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.brand}>Pandit ji</Text>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar} />
        </View>
      </View>

      {/* ── Pandit List ── */}
      <FlatList
        data={PANDIT_DATA}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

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
  hamburgerBtn: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(12),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hamburgerIcon: {
    color: colors.white,
    fontSize: fp(18),
    lineHeight: fp(20),
    fontFamily: fonts.bold,
  },
  brand: {
    flex: 1,
    textAlign: 'center',
    color: colors.textPrimary,
    fontFamily: fonts.semiBold,
    fontSize: fp(17),
  },
  avatarWrap: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(19),
    overflow: 'hidden',
    backgroundColor: '#EED9C4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: wp(34),
    height: wp(34),
    borderRadius: wp(17),
    backgroundColor: '#D4A574',
  },

  /* ── Search ── */
  searchBar: {
    marginBottom: hp(16),
  },

  /* ── List ── */
  listContent: {
    paddingHorizontal: wp(14),
    paddingTop: hp(14),
    paddingBottom: hp(110),
  },
});

export default PanditListScreen;
