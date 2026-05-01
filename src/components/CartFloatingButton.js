import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useSelector } from 'react-redux';

import { SCREEN_NAMES } from '../constants';
import { navigationRef } from '../Navigation/NavigationService';
import { selectCartTotalQuantity } from '../redux/slices/cartSlice';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { hp, wp, fp } from '../Utils/responsive';

const TAB_BAR_HEIGHT = hp(64);

/**
 * Global cart shortcut: fixed bottom-right when cart has items (all authenticated app screens).
 */
const CartFloatingButton = () => {
  const insets = useSafeAreaInsets();
  const count = useSelector(selectCartTotalQuantity);
  const [onCartScreen, setOnCartScreen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      if (!navigationRef.isReady()) {
        return;
      }
      const route = navigationRef.getCurrentRoute();
      setOnCartScreen(route?.name === SCREEN_NAMES.shopCart);
    };

    syncRoute();
    const unsub = navigationRef.addListener('state', syncRoute);
    return unsub;
  }, []);

  const bottomOffset =
    TAB_BAR_HEIGHT + Math.max(insets.bottom, hp(8)) + hp(12);

  const onPress = useCallback(() => {
    if (!navigationRef.isReady()) {
      return;
    }
    navigationRef.navigate(SCREEN_NAMES.tabs, {
      screen: SCREEN_NAMES.shop,
      params: { screen: SCREEN_NAMES.shopCart },
    });
  }, []);

  if (count <= 0 || onCartScreen) {
    return null;
  }

  const badgeText = count > 99 ? '99+' : String(count);

  return (
    <View style={[styles.wrap, { bottom: bottomOffset }]} pointerEvents="box-none">
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        accessibilityRole="button"
        accessibilityLabel={`Open cart, ${count} items`}
      >
        <MaterialCommunityIcons
          name="cart-outline"
          size={fp(26)}
          color={colors.white}
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: wp(16),
    zIndex: 50,
  },
  fab: {
    width: wp(48),
    height: wp(48),
    borderRadius: wp(24),
    backgroundColor: colors.shopAccent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(3) },
    shadowOpacity: 0.25,
    shadowRadius: wp(5),
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.9,
  },
  badge: {
    position: 'absolute',
    top: -hp(1),
    right: -wp(5),
    minWidth: wp(18),
    height: wp(18),
    borderRadius: wp(9),
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
    borderWidth: 2,
    borderColor: colors.shopScreenBg,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: fp(11),
    color: colors.white,
  },
});

export default CartFloatingButton;
