import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import { POOJA_KIT_ITEMS, buildDefaultCart } from '../../../data/poojaKitItems';

import KitItemRow from '../components/KitItemRow';

const CustomizeKitScreen = ({ route, navigation }) => {
  const { editable = false } = route.params || {};
  const insets = useSafeAreaInsets();

  const [cart, setCart] = useState(buildDefaultCart);

  const onAdd = useCallback(id => {
    setCart(prev => ({ ...prev, [id]: 1 }));
  }, []);

  const onIncrement = useCallback(id => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const onDecrement = useCallback(id => {
    setCart(prev => {
      const next = { ...prev };
      const current = next[id] || 0;
      if (current <= 1) {
        delete next[id];
      } else {
        next[id] = current - 1;
      }
      return next;
    });
  }, []);

  const total = useMemo(
    () =>
      POOJA_KIT_ITEMS.reduce(
        (sum, item) => sum + (cart[item.id] || 0) * item.price,
        0,
      ),
    [cart],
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

  const keyExtractor = useCallback(item => item.id, []);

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
        data={POOJA_KIT_ITEMS}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: hp(100) + footerPad },
        ]}
        ListHeaderComponent={
          <Text style={styles.subtitle}>{subtitle}</Text>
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
});

export default CustomizeKitScreen;
