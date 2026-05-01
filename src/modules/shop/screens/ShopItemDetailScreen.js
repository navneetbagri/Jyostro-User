import React, { useCallback, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useDispatch, useSelector } from 'react-redux';

import CustomButton from '../../../components/CustomButton';
import CustomHeader from '../../../components/CustomHeader';
import SearchBar from '../../../components/SearchBar';
import { SCREEN_NAMES } from '../../../constants';
import { addToCart } from '../../../redux/slices/cartSlice';
import { toggleShopWishlist } from '../../../redux/slices/appSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { getShopProductById } from '../shopProducts';
import { hp, wp, fp } from '../../../Utils/responsive';

const PRODUCT_DETAILS =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.';

const MOCK_ADDRESS = 'CP4-228/229, Sector 4, Vaishali, Ghaziabad, Uttar Pradesh 201010';

const formatRupee = n =>
  `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

const ShopItemDetailScreen = ({ navigation, route }) => {
  const productId = route.params?.productId;
  const product = useMemo(
    () => getShopProductById(productId),
    [productId]
  );

  const dispatch = useDispatch();
  const wishlistIds = useSelector(s => s.app.shopWishlistIds);
  const inWishlist = wishlistIds.map(String).includes(String(product.id));

  const [search, setSearch] = useState('');

  const discountLabel =
    product.discountPercent != null
      ? `${product.discountPercent}% OFF`
      : product.mrp > product.price
        ? `${Math.round((1 - product.price / product.mrp) * 100)}% OFF`
        : '';

  const goBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('ShopMain');
    }
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const onToggleWishlist = useCallback(() => {
    dispatch(toggleShopWishlist(product.id));
  }, [dispatch, product.id]);

  const onAddToCart = useCallback(() => {
    dispatch(addToCart({ product, quantity: 1 }));
  }, [dispatch, product]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Shop"
        onBackPress={goBack}
        onProfilePress={goProfile}
        backgroundColor={colors.shopScreenBg}
        accentColor={colors.shopAccent}
      />
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search for pooja services"
        style={styles.searchBar}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <Image source={product.image} style={styles.heroImage} />
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{product.rating}</Text>
            <MaterialCommunityIcons
              name="star"
              size={fp(12)}
              color={colors.shopAccent}
            />
          </View>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title}>{product.title}</Text>
          <Pressable
            onPress={onToggleWishlist}
            style={({ pressed }) => [
              styles.wishlistBtn,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={
              inWishlist ? 'Remove from wishlist' : 'Add to wishlist'
            }
          >
            <MaterialCommunityIcons
              name={inWishlist ? 'heart' : 'heart-outline'}
              size={fp(20)}
              color={colors.shopAccent}
            />
          </Pressable>
        </View>
        <Text style={styles.subtitle}>{product.subtitle}</Text>

        <View style={styles.priceRow}>
          <Text style={[styles.mrp, styles.priceGap]}>{formatRupee(product.mrp)}</Text>
          <Text style={[styles.price, styles.priceGap]}>{formatRupee(product.price)}</Text>
          {discountLabel ? (
            <Text style={styles.discount}>{discountLabel}</Text>
          ) : null}
        </View>

        <Text style={styles.sectionTitle}>Product details</Text>
        <Text style={styles.bodyGrey}>{PRODUCT_DETAILS}</Text>

        <Text style={[styles.sectionTitle, styles.sectionSpaced]}>
          Delivery & Services
        </Text>
        <View style={styles.deliveryBox}>
          <MaterialCommunityIcons
            name="map-marker-outline"
            size={fp(22)}
            color={colors.shopAccent}
            style={styles.deliveryIcon}
          />
          <Text style={styles.addressText} numberOfLines={2}>
            {MOCK_ADDRESS}
          </Text>
          <Pressable style={({ pressed }) => pressed && styles.pressed}>
            <Text style={styles.changeLink}>Change</Text>
          </Pressable>
        </View>
        <View style={[styles.deliveryBox, styles.deliveryBoxSecond]}>
          <MaterialCommunityIcons
            name="check-circle-outline"
            size={fp(22)}
            color={colors.shopAccent}
            style={styles.deliveryIcon}
          />
          <Text style={styles.deliveryLine}>
            Delivery between 17 March - 19 March
          </Text>
        </View>

        <View style={styles.returnRow}>
          <MaterialCommunityIcons
            name="autorenew"
            size={fp(22)}
            color={colors.shopAccent}
            style={styles.returnIcon}
          />
          <Text style={styles.returnText}>
            <Text style={styles.returnBold}>Hassle free 14 days Return & Exchange </Text>
            <Text style={styles.returnPolicy}>(Return Policy)</Text>
          </Text>
        </View>

        <CustomButton
          title="Add To Cart"
          onPress={onAddToCart}
          variant="outline"
          buttonColor={colors.shopAccent}
          style={styles.addToCartBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.shopScreenBg,
  },
  searchBar: {
    marginHorizontal: wp(14),
    marginBottom: hp(10),
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingBottom: hp(120),
  },
  heroWrap: {
    position: 'relative',
    borderRadius: wp(14),
    overflow: 'hidden',
    backgroundColor: colors.profileInputBg,
  },
  heroImage: {
    width: '100%',
    height: hp(220),
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    left: wp(12),
    bottom: wp(12),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: wp(10),
    paddingVertical: hp(5),
    borderRadius: wp(20),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(1) },
        shadowOpacity: 0.12,
        shadowRadius: wp(2),
      },
      android: { elevation: 2 },
    }),
  },
  ratingText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(13),
    color: colors.black,
    marginRight: wp(3),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: hp(14),
  },
  title: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: colors.black,
    lineHeight: fp(24),
    paddingRight: wp(8),
  },
  wishlistBtn: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(10),
    borderWidth: 1,
    borderColor: colors.shopAccent,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  subtitle: {
    marginTop: hp(10),
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(20),
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: hp(12),
  },
  priceGap: {
    marginRight: wp(8),
  },
  mrp: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  price: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: colors.black,
  },
  discount: {
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: colors.shopAccent,
  },
  sectionTitle: {
    marginTop: hp(20),
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
  },
  sectionSpaced: {
    marginTop: hp(22),
  },
  bodyGrey: {
    marginTop: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(20),
    color: colors.textSecondary,
  },
  deliveryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(10),
    paddingVertical: hp(12),
    paddingHorizontal: wp(12),
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: colors.profileInputBorder,
    backgroundColor: colors.white,
  },
  deliveryBoxSecond: {
    marginTop: hp(10),
  },
  deliveryIcon: {
    marginRight: wp(10),
  },
  addressText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textPrimary,
    lineHeight: fp(19),
    marginRight: wp(8),
  },
  changeLink: {
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: colors.black,
    textDecorationLine: 'underline',
    textDecorationStyle: 'dashed',
  },
  deliveryLine: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textPrimary,
    lineHeight: fp(19),
  },
  returnRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: hp(16),
    paddingRight: wp(8),
  },
  returnIcon: {
    marginRight: wp(10),
    marginTop: hp(1),
  },
  returnText: {
    flex: 1,
    fontSize: fp(13),
    lineHeight: fp(20),
  },
  returnBold: {
    fontFamily: fonts.semiBold,
    color: colors.shopAccent,
  },
  returnPolicy: {
    fontFamily: fonts.regular,
    color: colors.secondary,
  },
  addToCartBtn: {
    marginTop: hp(28),
  },
  pressed: {
    opacity: 0.88,
  },
});

export default ShopItemDetailScreen;
