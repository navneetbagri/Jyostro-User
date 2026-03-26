import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SearchBar from '../../../components/SearchBar';
import ServiceGridCard from '../../../components/ServiceGridCard';
import { SCREEN_NAMES } from '../../../constants';
import { POOJA_SERVICES } from '../../../data/poojaServices';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { wp, hp, fp } from '../../../Utils/responsive';

const HEADER_HEIGHT = hp(56);

const PoojaScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const openDrawerIfPossible = useCallback(() => {
    let nav = navigation;
    while (nav) {
      nav = nav.getParent?.();
      if (nav?.openDrawer) {
        nav.openDrawer();
        return;
      }
    }
  }, [navigation]);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return POOJA_SERVICES;
    }
    return POOJA_SERVICES.filter(
      s =>
        s.title.toLowerCase().includes(q) ||
        s.hindiTitle.includes(q)
    );
  }, [search]);

  const renderItem = useCallback(
    ({ item }) => (
      <ServiceGridCard
        title={item.title}
        hindiTitle={item.hindiTitle}
        image={item.image}
        price={item.price}
        salePrice={item.salePrice}
        onPress={() =>
          navigation.navigate(SCREEN_NAMES.serviceDetail, {
            serviceId: item.id,
          })
        }
      />
    ),
    [navigation]
  );

  const keyExtractor = useCallback(item => item.id, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.hamburgerBtn}
          onPress={openDrawerIfPossible}
          activeOpacity={0.7}
        >
          <Text style={styles.hamburgerIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.brand}>Services</Text>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar} />
        </View>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search for pooja services"
        style={styles.searchBar}
      />

      <FlatList
        data={filteredData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        windowSize={5}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primaryLight,
  },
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
  searchBar: {
    margin: hp(14),
  },
  listContent: {
    paddingHorizontal: wp(14),
    paddingTop: hp(14),
    paddingBottom: hp(110),
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});

export default PoojaScreen;
