import React, { memo } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import { serviceDetailSpacing } from '../../theme/serviceDetailSpacing';
import { wp, hp, fp } from '../../Utils/responsive';

const ServiceDetailHero = memo(({ imageSource, hindiTitle, title }) => (
  <View style={styles.wrap}>
    <ImageBackground
      source={imageSource}
      style={styles.image}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.45)', 'rgba(0,0,0,0.88)']}
        locations={[0.2, 0.55, 1]}
        style={styles.gradient}
      >
        <Text style={styles.hindi}>{hindiTitle}</Text>
        <Text style={styles.english}>{title}</Text>
      </LinearGradient>
    </ImageBackground>
  </View>
));

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: serviceDetailSpacing.screenPaddingH,
    borderRadius: serviceDetailSpacing.heroRadius,
    overflow: 'hidden',
    backgroundColor: '#FFE8D4',
  },
  image: {
    width: '100%',
    height: serviceDetailSpacing.heroHeight,
    justifyContent: 'flex-end',
  },
  gradient: {
    paddingHorizontal: wp(16),
    paddingBottom: hp(18),
    paddingTop: hp(48),
  },
  hindi: {
    color: colors.white,
    fontFamily: fonts.semiBold,
    fontSize: fp(14),
    marginBottom: hp(6),
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  english: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(22),
    lineHeight: fp(28),
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});

ServiceDetailHero.displayName = 'ServiceDetailHero';

export default ServiceDetailHero;
