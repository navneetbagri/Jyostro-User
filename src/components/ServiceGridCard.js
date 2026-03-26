import React, { memo } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { wp, hp, fp } from '../Utils/responsive';
import LinearGradient from 'react-native-linear-gradient';

const ServiceGridCard = ({ title, hindiTitle, image, price, salePrice, onPress }) => (
  <TouchableOpacity
    style={styles.card}
    activeOpacity={0.8}
    onPress={onPress}
  >
    {/* Image with Hindi Title Overlay */}
    <View style={styles.imageContainer}>
      <ImageBackground source={image} style={styles.image} resizeMode="cover">
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
          style={styles.gradient}
        >
          <Text style={styles.hindiTitle}>{hindiTitle}</Text>
        </LinearGradient>
      </ImageBackground>
    </View>

    {/* Text info */}
    <Text style={styles.title} numberOfLines={1}>{title}</Text>
    
    <Text style={styles.priceContainer}>
      <Text style={styles.originalPrice}>Rs. {price.toFixed(2)}</Text>
    </Text>
    
    <Text style={styles.salePrice}>Sale price Rs. {salePrice.toFixed(2)}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    width: wp(160),
    marginBottom: hp(20),
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: hp(110),
    borderRadius: wp(12),
    overflow: 'hidden',
    backgroundColor: '#FFF0E0', // Placeholder bg
    marginBottom: hp(10),
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  gradient: {
    height: '45%',
    justifyContent: 'flex-end',
    paddingBottom: hp(8),
    paddingHorizontal: wp(6),
  },
  hindiTitle: {
    color: colors.white,
    fontFamily: fonts.semiBold,
    fontSize: fp(11),
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  title: {
    fontSize: fp(13),
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginBottom: hp(4),
  },
  priceContainer: {
    marginBottom: hp(2),
  },
  originalPrice: {
    fontSize: fp(11),
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    textDecorationLine: 'line-through',
  },
  salePrice: {
    fontSize: fp(11),
    fontFamily: fonts.medium,
    color: colors.primary, // Orange shade matching screenshot
  },
});

export default memo(ServiceGridCard);
