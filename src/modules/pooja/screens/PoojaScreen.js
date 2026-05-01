  import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomHeader from '../../../components/CustomHeader';
import SearchBar from '../../../components/SearchBar';
import ServiceGridCard from '../../../components/ServiceGridCard';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { wp, hp } from '../../../Utils/responsive';
import Assets from '../../../Utils/Assets';

const PoojaScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const loadServices = useCallback(async ({ refresh = false } = {}) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      setError('');
      const response = await getRequest(endpoint.GET_POOJA_LIST, {
        params: { per_page: 15, page: 1 },
      });
      const fetchedServices = Array.isArray(response?.data?.services)
        ? response.data.services
        : [];
      setServices(fetchedServices);
    } catch (apiError) {
      setError(apiError?.message || 'Failed to load services.');
      setServices([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return services;
    }
    return services.filter(s =>
      String(s?.name || '')
        .toLowerCase()
        .includes(q),
    );
  }, [search, services]);

  const renderItem = useCallback(
    ({ item }) => (
      <ServiceGridCard
        title={item?.name || 'Pooja Service'}
        hindiTitle={item?.category?.name || item?.name || ''}
        image={item?.service_image ? { uri: item.service_image } : Assets.homeCard}
        price={Number(item?.base_price || 0)}
        salePrice={Number(item?.base_price || 0)}
        onPress={() =>
          navigation.navigate(SCREEN_NAMES.serviceDetail, {
            serviceId: item.id,
          })
        }
      />
    ),
    [navigation]
  );

  const keyExtractor = useCallback(item => String(item.id), []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <CustomHeader
        title="Services"
        onMenuPress={openMenu}
        onProfilePress={goProfile}
        backgroundColor={colors.primaryLight}
      />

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
        refreshing={refreshing}
        onRefresh={() => loadServices({ refresh: true })}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        windowSize={5}
        removeClippedSubviews
        ListEmptyComponent={
          <View style={styles.emptyState}>
            {loading ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <Text style={styles.emptyText}>
                {error || 'No pooja services available right now.'}
              </Text>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primaryLight,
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(32),
  },
  emptyText: {
    color: colors.textSecondary,
    fontFamily: fonts.medium,
  },
});

export default PoojaScreen;
