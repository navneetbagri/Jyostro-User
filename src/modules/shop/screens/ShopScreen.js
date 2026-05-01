import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useDispatch, useSelector } from 'react-redux';

import CustomHeader from '../../../components/CustomHeader';
import SearchBar from '../../../components/SearchBar';
import { SCREEN_NAMES } from '../../../constants';
import { toggleShopWishlist } from '../../../redux/slices/appSlice';
import { SHOP_PRODUCTS } from '../shopProducts';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const GRID_GAP = wp(10);
const H_PADDING = wp(14);

const formatRupee = n =>
  `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

const ProductCard = ({ item, width, inWishlist, onToggleWishlist, onPressCard }) => {
  const discountLabel =
    item.discountPercent != null
      ? `${item.discountPercent}% OFF`
      : item.mrp > item.price
        ? `${Math.round((1 - item.price / item.mrp) * 100)}% OFF`
        : '';

  return (
    <View style={[styles.card, { width }]}>
      <Pressable
        onPress={onPressCard}
        style={({ pressed }) => pressed && styles.cardInnerPress}
      >
        <View style={styles.imageWrap}>
          <Image source={item.image} style={styles.productImage} />
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{item.rating}</Text>
            <MaterialCommunityIcons
              name="star"
              size={fp(12)}
              color={colors.shopAccent}
            />
          </View>
        </View>
      </Pressable>
      <View style={styles.titleRow}>
        <Pressable
          onPress={onPressCard}
          style={({ pressed }) => [
            styles.titleTap,
            pressed && styles.cardInnerPress,
          ]}
        >
          <Text style={styles.productTitle} numberOfLines={2}>
            {item.title}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onToggleWishlist(item.id)}
          style={({ pressed }) => [
            styles.wishlistBtn,
            pressed && styles.wishlistBtnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            inWishlist ? 'Remove from wishlist' : 'Add to wishlist'
          }
        >
          <MaterialCommunityIcons
            name={inWishlist ? 'heart' : 'heart-outline'}
            size={fp(16)}
            color={colors.shopAccent}
          />
        </Pressable>
      </View>
      <Pressable
        onPress={onPressCard}
        style={({ pressed }) => pressed && styles.cardInnerPress}
      >
        <Text style={styles.subtitle} numberOfLines={2}>
          {item.subtitle}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.mrp, styles.priceGap]}>{formatRupee(item.mrp)}</Text>
          <Text style={[styles.price, styles.priceGap]}>{formatRupee(item.price)}</Text>
          {discountLabel ? (
            <Text style={styles.discount}>{discountLabel}</Text>
          ) : null}
        </View>
      </Pressable>
    </View>
  );
};

const ShopScreen = ({ navigation }) => {
  const { width: screenW } = useWindowDimensions();
  const dispatch = useDispatch();
  const wishlistIds = useSelector(s => s.app.shopWishlistIds);

  const [search, setSearch] = useState('');

  const cardWidth = useMemo(
    () => (screenW - H_PADDING * 2 - GRID_GAP) / 2,
    [screenW]
  );

  const wishlistSet = useMemo(
    () => new Set(wishlistIds.map(String)),
    [wishlistIds]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return SHOP_PRODUCTS;
    }
    return SHOP_PRODUCTS.filter(p => p.title.toLowerCase().includes(q));
  }, [search]);

  const openMenu = useCallback(() => {
    const tabNav = navigation.getParent();
    const drawerNav = tabNav?.getParent?.();
    if (drawerNav) {
      drawerNav.dispatch(DrawerActions.openDrawer());
    } else {
      navigation.dispatch(DrawerActions.openDrawer());
    }
  }, [navigation]);

  const goProfile = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, { screen: SCREEN_NAMES.profile });
  }, [navigation]);

  const onToggleWishlist = useCallback(
    id => {
      dispatch(toggleShopWishlist(id));
    },
    [dispatch]
  );

  const openProduct = useCallback(
    productId => {
      navigation.navigate(SCREEN_NAMES.shopItemDetail, { productId });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }) => (
      <ProductCard
        item={item}
        width={cardWidth}
        inWishlist={wishlistSet.has(String(item.id))}
        onToggleWishlist={onToggleWishlist}
        onPressCard={() => openProduct(item.id)}
      />
    ),
    [cardWidth, wishlistSet, onToggleWishlist, openProduct]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Shop"
        onMenuPress={openMenu}
        onProfilePress={goProfile}
        backgroundColor={colors.shopScreenBg}
        accentColor={colors.shopAccent}
      />
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search for Item"
        style={styles.searchBar}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={renderItem}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No items match your search.</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.shopScreenBg,
  },
  searchBar: {
    marginHorizontal: H_PADDING,
    marginBottom: hp(12),
  },
  listContent: {
    paddingHorizontal: H_PADDING,
    paddingBottom: hp(100),
  },
  columnWrap: {
    justifyContent: 'space-between',
    marginBottom: GRID_GAP,
  },
  empty: {
    textAlign: 'center',
    marginTop: hp(24),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textSecondary,
  },
  cardInnerPress: {
    opacity: 0.96,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: wp(14),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    paddingBottom: hp(2),
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    aspectRatio: 0.72,
    backgroundColor: colors.profileInputBg,
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderTopLeftRadius: wp(14),
    borderTopRightRadius: wp(14),
  },
  ratingBadge: {
    position: 'absolute',
    left: wp(8),
    bottom: wp(8),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: wp(8),
    paddingVertical: hp(4),
    borderRadius: wp(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.12,
    shadowRadius: wp(2),
    elevation: 2,
  },
  ratingText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(12),
    color: colors.black,
    marginRight: wp(2),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: wp(8),
    marginTop: hp(8),
  },
  titleTap: {
    flex: 1,
    marginRight: wp(6),
    minWidth: 0,
  },
  productTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: colors.black,
    lineHeight: fp(19),
  },
  wishlistBtn: {
    width: wp(22),
    height: wp(18),
    borderRadius: wp(4),
    borderWidth: 0.7,
    borderColor: colors.shopAccent,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  wishlistBtnPressed: {
    opacity: 0.85,
  },
  subtitle: {
    paddingHorizontal: wp(8),
    marginTop: hp(4),
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: colors.textSecondary,
    lineHeight: fp(17),
  },
  priceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: wp(8),
    marginTop: hp(4),
  },
  priceGap: {
    marginRight: wp(6),
  },
  mrp: {
    fontFamily: fonts.regular,
    fontSize: fp(12),
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  price: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
  },
  discount: {
    fontFamily: fonts.bold,
    fontSize: fp(12),
    color: colors.shopAccent,
  },
});

export default ShopScreen;
