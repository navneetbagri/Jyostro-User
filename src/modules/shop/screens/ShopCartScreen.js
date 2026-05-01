import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useDispatch, useSelector } from 'react-redux';

import CustomButton from '../../../components/CustomButton';
import CustomHeader from '../../../components/CustomHeader';
import {
  removeFromCart,
  selectCartItems,
  setLineQuantity,
} from '../../../redux/slices/cartSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { getShopProductById } from '../shopProducts';
import { hp, wp, fp } from '../../../Utils/responsive';

const FEES = 25;
const QTY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const formatRupee = n =>
  `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

const DashedRule = () => (
  <View style={styles.dashWrap}>
    <View style={styles.dashLine} />
  </View>
);

const StarRow = ({ ratingStr }) => {
  const r = Math.min(5, Math.max(0, parseFloat(String(ratingStr)) || 0));
  const full = Math.floor(r);
  const hasHalf = r - full >= 0.5 && full < 5;
  return (
    <View style={styles.starRow}>
      {[0, 1, 2, 3, 4].map(i => {
        if (i < full) {
          return (
            <MaterialCommunityIcons
              key={i}
              name="star"
              size={fp(14)}
              color={colors.black}
              style={styles.starIcon}
            />
          );
        }
        if (i === full && hasHalf) {
          return (
            <MaterialCommunityIcons
              key={i}
              name="star-half-full"
              size={fp(14)}
              color={colors.black}
              style={styles.starIcon}
            />
          );
        }
        return (
          <MaterialCommunityIcons
            key={i}
            name="star-outline"
            size={fp(14)}
            color={colors.textSecondary}
            style={styles.starIcon}
          />
        );
      })}
    </View>
  );
};

const ShopCartScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();

  const [qtyModalProductId, setQtyModalProductId] = useState(null);

  const goBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('ShopMain');
    }
  }, [navigation]);

  const linesSubtotal = useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items]
  );

  const totalMrp = useMemo(
    () =>
      items.reduce(
        (s, i) => s + (i.mrp != null ? i.mrp : i.price) * i.quantity,
        0
      ),
    [items]
  );

  const discountAmount = useMemo(
    () => Math.max(0, totalMrp - linesSubtotal),
    [totalMrp, linesSubtotal]
  );

  const grandTotal = useMemo(
    () => linesSubtotal + FEES,
    [linesSubtotal]
  );

  const onPlaceOrder = useCallback(() => {
    Alert.alert('Place order', 'Checkout will be available soon.');
  }, []);

  const activeQtyLine = useMemo(
    () => items.find(i => i.productId === qtyModalProductId),
    [items, qtyModalProductId]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Cart"
        onBackPress={goBack}
        backgroundColor={colors.shopScreenBg}
        accentColor={colors.shopAccent}
      />
      {items.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.empty}>Your cart is empty.</Text>
        </View>
      ) : (
        <View style={styles.flex}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: hp(110) + insets.bottom },
            ]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              <View style={styles.deliveryIconBox}>
                <MaterialCommunityIcons
                  name="home-outline"
                  size={fp(22)}
                  color={colors.shopAccent}
                />
              </View>
              <View style={styles.deliveryBody}>
                <Text style={styles.deliveryTitle}>
                  Delivery to: <Text style={styles.deliveryName}>Ram kumar</Text>
                  , 203402
                </Text>
                <Text style={styles.deliveryDisclaimer}>
                  By using this application, you agree to follow the terms and
                  conditions of delivery and service as outlined by the platform.
                </Text>
                <Pressable style={({ pressed }) => pressed && styles.pressed}>
                  <Text style={styles.changeLink}>Change</Text>
                </Pressable>
              </View>
            </View>

            {items.map(line => {
              const p = getShopProductById(line.productId);
              const discPct =
                p.discountPercent != null
                  ? `${p.discountPercent}% OFF`
                  : line.mrp && line.mrp > line.price
                    ? `${Math.round((1 - line.price / line.mrp) * 100)}% OFF`
                    : '';

              return (
                <View key={line.productId} style={[styles.card, styles.itemCard]}>
                  <View style={styles.itemRow}>
                    <Image source={p.image} style={styles.itemImage} />
                    <View style={styles.itemMain}>
                      <View style={styles.itemTitleRow}>
                        <Text style={styles.itemTitle} numberOfLines={2}>
                          {line.title}
                        </Text>
                        <Pressable
                          onPress={() => setQtyModalProductId(line.productId)}
                          style={({ pressed }) => [
                            styles.qtyPill,
                            pressed && styles.pressed,
                          ]}
                        >
                          <Text style={styles.qtyPillText}>
                            Qty: {line.quantity}
                          </Text>
                          <MaterialCommunityIcons
                            name="chevron-down"
                            size={fp(18)}
                            color={colors.white}
                          />
                        </Pressable>
                      </View>
                      <Text style={styles.itemDesc} numberOfLines={2}>
                        {p.subtitle}
                      </Text>
                      <StarRow ratingStr={p.rating} />
                      <View style={styles.itemPriceRow}>
                        <Text style={styles.itemMrp}>
                          {formatRupee(line.mrp ?? p.mrp)}
                        </Text>
                        <Text style={styles.itemPrice}>
                          {formatRupee(line.price)}
                        </Text>
                        {discPct ? (
                          <Text style={styles.itemDisc}>{discPct}</Text>
                        ) : null}
                      </View>
                    </View>
                  </View>
                  <DashedRule />
                  <Pressable
                    onPress={() => dispatch(removeFromCart(line.productId))}
                    style={({ pressed }) => [
                      styles.removeRow,
                      pressed && styles.pressed,
                    ]}
                  >
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={fp(18)}
                      color={colors.black}
                    />
                    <Text style={styles.removeText}>Remove</Text>
                  </Pressable>
                </View>
              );
            })}

            <View style={[styles.card, styles.summaryCard]}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>MRP</Text>
                <Text style={styles.summaryValue}>{formatRupee(totalMrp)}</Text>
              </View>
              <DashedRule />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Fees</Text>
                <Text style={styles.summaryValue}>{formatRupee(FEES)}</Text>
              </View>
              <DashedRule />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discounts</Text>
                <Text
                  style={
                    discountAmount > 0
                      ? styles.summaryDiscount
                      : styles.summaryValue
                  }
                >
                  {discountAmount > 0
                    ? `-${formatRupee(discountAmount)}`
                    : formatRupee(0)}
                </Text>
              </View>
              <DashedRule />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryTotalLabel}>Total Amount</Text>
                <Text style={styles.summaryTotalValue}>
                  {formatRupee(grandTotal)}
                </Text>
              </View>
            </View>
          </ScrollView>

          <View
            style={[
              styles.checkoutBar,
              { paddingBottom: Math.max(insets.bottom, hp(10)) },
            ]}
          >
            <View style={styles.checkoutLeft}>
              <Text style={styles.checkoutMrp}>{formatRupee(totalMrp)}</Text>
              <Text style={styles.checkoutPrice}>{formatRupee(grandTotal)}</Text>
            </View>
            <CustomButton
              title="Place Order"
              onPress={onPlaceOrder}
              buttonColor={colors.shopAccent}
              style={styles.placeOrderBtn}
            />
          </View>
        </View>
      )}

      <Modal
        visible={qtyModalProductId != null}
        transparent
        animationType="fade"
        onRequestClose={() => setQtyModalProductId(null)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setQtyModalProductId(null)}
          />
          <View
            style={[
              styles.modalSheet,
              { marginBottom: Math.max(insets.bottom, hp(12)) + hp(72) },
            ]}
          >
            <Text style={styles.modalTitle}>Quantity</Text>
            {QTY_OPTIONS.map(q => (
              <Pressable
                key={q}
                style={({ pressed }) => [
                  styles.modalRow,
                  activeQtyLine?.quantity === q && styles.modalRowActive,
                  pressed && styles.pressed,
                ]}
                onPress={() => {
                  if (qtyModalProductId) {
                    dispatch(
                      setLineQuantity({
                        productId: qtyModalProductId,
                        quantity: q,
                      })
                    );
                  }
                  setQtyModalProductId(null);
                }}
              >
                <Text style={styles.modalRowText}>{q}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.shopScreenBg,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(14),
    paddingTop: hp(10),
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: 'rgba(255,140,82,0.55)',
    padding: wp(12),
    marginBottom: hp(12),
  },
  deliveryIconBox: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(8),
    backgroundColor: '#F0F1F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(12),
  },
  deliveryBody: {
    flex: 1,
    minWidth: 0,
  },
  deliveryTitle: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.black,
    lineHeight: fp(20),
  },
  deliveryName: {
    fontFamily: fonts.bold,
  },
  deliveryDisclaimer: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(11),
    lineHeight: fp(16),
    color: colors.textSecondary,
  },
  changeLink: {
    marginTop: hp(8),
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: colors.black,
    textDecorationLine: 'underline',
  },
  itemCard: {
    flexDirection: 'column',
    padding: wp(12),
  },
  itemRow: {
    flexDirection: 'row',
  },
  itemImage: {
    width: wp(92),
    height: wp(92),
    borderRadius: wp(10),
    marginRight: wp(12),
    backgroundColor: colors.profileInputBg,
  },
  itemMain: {
    flex: 1,
    minWidth: 0,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  itemTitle: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
    marginRight: wp(8),
  },
  qtyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.shopAccent,
    paddingLeft: wp(10),
    paddingRight: wp(4),
    paddingVertical: hp(5),
    borderRadius: wp(20),
  },
  qtyPillText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: colors.white,
    marginRight: wp(2),
  },
  itemDesc: {
    marginTop: hp(6),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    lineHeight: fp(17),
    color: colors.textSecondary,
  },
  starRow: {
    flexDirection: 'row',
    marginTop: hp(8),
  },
  starIcon: {
    marginRight: wp(2),
  },
  itemPriceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: hp(10),
  },
  itemMrp: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
    marginRight: wp(8),
  },
  itemPrice: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
    marginRight: wp(8),
  },
  itemDisc: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.shopAccent,
  },
  dashWrap: {
    marginVertical: hp(12),
    overflow: 'hidden',
  },
  dashLine: {
    height: 1,
    borderBottomWidth: 1,
    borderStyle: Platform.OS === 'ios' ? 'dashed' : 'solid',
    borderColor: colors.profileInputBorder,
    marginHorizontal: wp(2),
  },
  removeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(4),
  },
  removeText: {
    marginLeft: wp(8),
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: colors.black,
  },
  summaryCard: {
    flexDirection: 'column',
    paddingVertical: hp(4),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(10),
    paddingHorizontal: wp(4),
  },
  summaryLabel: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.black,
  },
  summaryValue: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: colors.black,
  },
  summaryDiscount: {
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    color: colors.shopAccent,
  },
  summaryTotalLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
  },
  summaryTotalValue: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
  },
  checkoutBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(14),
    paddingTop: hp(12),
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.profileInputBorder,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(-2) },
        shadowOpacity: 0.08,
        shadowRadius: wp(4),
      },
      android: { elevation: 10 },
    }),
  },
  checkoutLeft: {
    flex: 1,
    marginRight: wp(12),
  },
  checkoutMrp: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  checkoutPrice: {
    marginTop: hp(2),
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: colors.black,
  },
  placeOrderBtn: {
    minWidth: wp(140),
    paddingVertical: hp(11),
    borderRadius: wp(12),
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(24),
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fp(15),
    color: colors.textSecondary,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    marginHorizontal: wp(16),
    backgroundColor: colors.white,
    borderRadius: wp(14),
    paddingVertical: hp(8),
    maxHeight: hp(320),
  },
  modalTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
    paddingHorizontal: wp(16),
    paddingBottom: hp(8),
  },
  modalRow: {
    paddingVertical: hp(12),
    paddingHorizontal: wp(16),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.profileInputBorder,
  },
  modalRowActive: {
    backgroundColor: 'rgba(255,140,82,0.12)',
  },
  modalRowText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(16),
    color: colors.textPrimary,
  },
});

export default ShopCartScreen;
