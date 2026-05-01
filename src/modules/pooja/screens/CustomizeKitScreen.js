import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import endpoint from '../../../constants/endpoint';
import { getRequest, withPathParam } from '../../../Services/apiService';
import Assets from '../../../Utils/Assets';

import KitItemRow from '../components/KitItemRow';

const CustomizeKitScreen = ({ route, navigation }) => {
  const { editable = false, serviceId, initialKitItems = [] } = route.params || {};
  const insets = useSafeAreaInsets();

  const [kitItems, setKitItems] = useState(initialKitItems);
  const [loading, setLoading] = useState(initialKitItems.length === 0);
  const [error, setError] = useState('');
  const [cart, setCart] = useState({});

  useEffect(() => {
    let mounted = true;
    const syncCart = items => {
      const next = {};
      items.forEach(item => {
        const qty = Number(item?.effective_quantity ?? item?.quantity ?? 0);
        if (qty > 0) {
          next[item.id] = qty;
        }
      });
      if (mounted) {
        setCart(next);
      }
    };

    const normalize = source =>
      source
        .map(item => ({
          id: String(item?.id),
          name: String(item?.name || 'Kit Item'),
          description: String(item?.description || ''),
          imageUri: item?.image || item?.imageUri || '',
          image:
            item?.image && typeof item.image === 'object'
              ? item.image
              : item?.image || item?.imageUri
                ? { uri: item?.image || item?.imageUri }
                : '',
          price: Number(item?.price || 0),
          quantity: Number(item?.quantity || 0),
          effective_quantity: Number(
            item?.effective_quantity ?? item?.quantity ?? 0,
          ),
          line_total: Number(
            item?.line_total ??
              Number(item?.price || 0) *
                Number(item?.effective_quantity ?? item?.quantity ?? 0),
          ),
          is_mandatory: Boolean(item?.is_mandatory),
          item_type: String(item?.item_type || ''),
          sort_order: Number(item?.sort_order || 0),
          unit: item?.unit || 'unit',
        }))
        .sort((a, b) => a.sort_order - b.sort_order);

    const load = async () => {
      if (initialKitItems.length > 0) {
        console.log(initialKitItems, 'initialKitItems');
        const normalized = normalize(initialKitItems);
        setKitItems(normalized);
        syncCart(normalized);
        setLoading(false);
        return;
      }
      if (!serviceId) {
        setKitItems([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const response = await getRequest(
          withPathParam(endpoint.GET_POOJA_KITS, 'service_id', serviceId),
        );
        const source =
          (Array.isArray(response?.data?.items) && response.data.items) ||
          (Array.isArray(response?.data?.kit_items) && response.data.kit_items) ||
          (Array.isArray(response?.data) && response.data) ||
          [];
        const normalized = normalize(source);
        if (mounted) {
          setKitItems(normalized);
          syncCart(normalized);
        }
      } catch (apiError) {
        if (mounted) {
          setKitItems([]);
          setError(apiError?.message || 'Unable to load kit items.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [initialKitItems, serviceId]);

  const onAdd = useCallback(id => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const onIncrement = useCallback(id => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const onDecrement = useCallback(id => {
    setCart(prev => {
      const item = kitItems.find(i => i.id === id);
      const minQty = item?.is_mandatory ? Number(item.quantity || 1) : 0;
      const next = { ...prev };
      const current = next[id] || 0;
      if (current <= minQty) {
        if (item?.is_mandatory) {
          next[id] = minQty;
        } else {
          delete next[id];
        }
      } else {
        next[id] = current - 1;
      }
      return next;
    });
  }, [kitItems]);

  const total = useMemo(
    () =>
      kitItems.reduce(
        (sum, item) => sum + (cart[item.id] || 0) * item.price,
        0,
      ),
    [cart, kitItems],
  );

  const footerPad = Math.max(insets.bottom, hp(12));

  const onAddToBooking = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const headerTitle = editable ? 'Customize Your Kit' : 'Kit Items';
  const subtitle = editable
    ? 'Select items to add to your personalized pooja samagri kit.'
    : 'Items included in the inbuilt pooja kit.';

  const renderItem = useCallback(
    ({ item }) => (
      <KitItemRow
        item={item}
        qty={cart[item.id] || 0}
        editable={editable}
        onAdd={onAdd}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    ),
    [cart, editable, onAdd, onIncrement, onDecrement],
  );

  const keyExtractor = useCallback(item => String(item.id), []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{headerTitle}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={kitItems}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: hp(100) + footerPad },
        ]}
        ListHeaderComponent={
          <View>
            <Text style={styles.subtitle}>{subtitle}</Text>
            {loading ? (
              <View style={styles.loadingWrapInline}>
                <ActivityIndicator color={colors.primary} />
              </View>
            ) : null}
            {!loading && error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>
        }
        initialNumToRender={8}
        windowSize={5}
        removeClippedSubviews
      />

      <View style={[styles.footer, { paddingBottom: footerPad }]}>
        <View style={styles.footerInner}>
          <View style={styles.totalWrap}>
            <Text style={styles.totalLabel}>
              {editable ? 'CUSTOM KIT TOTAL' : 'KIT TOTAL'}
            </Text>
            <Text style={styles.totalValue}>
              ₹{total.toLocaleString('en-IN')}
            </Text>
          </View>
          {editable && (
            <CustomButton
            style={styles.addBtn}
              title="Add to Booking"
              onPress={onAddToBooking}
              buttonColor={colors.primary}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(16),
    paddingVertical: hp(10),
  },
  backIcon: {
    fontSize: fp(32),
    color: bookingTheme.primaryOrange,
    fontFamily: fonts.bold,
    width: wp(36),
    lineHeight: fp(36),
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: bookingTheme.navy,
  },
  headerSpacer: { width: wp(36) },
  list: {
    paddingHorizontal: wp(16),
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: bookingTheme.muted,
    lineHeight: fp(20),
    marginBottom: hp(16),
  },
  loadingWrapInline: {
    marginBottom: hp(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    marginBottom: hp(12),
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.danger,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: wp(16),
    paddingTop: hp(10),
    backgroundColor: bookingTheme.screenBg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: bookingTheme.borderLight,
  },
  footerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalWrap: {
    flex: 1,
    marginRight: wp(12),
  },
  totalLabel: {
    fontFamily: fonts.semiBold,
    fontSize: fp(10),
    letterSpacing: 0.5,
    color: bookingTheme.muted,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: bookingTheme.navy,
    marginTop: hp(2),
  },
  addBtn: {
    paddingHorizontal: wp(16),
  },
});

export default CustomizeKitScreen;
