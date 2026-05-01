import React from 'react';
import OnboardingLayout from './OnboardingLayout';
import Assets from '../../../Utils/Assets';

const IntroMobile1Screen = ({ navigation }) => (
  <OnboardingLayout
    useSplashBackground
    centerImage={Assets.homeCard}
    title="Pandit ji"
    description=""
    buttonText="Continue"
    showSkip
    onSkip={() => navigation.navigate('LoginMobile')}
    onPress={() => navigation.navigate('IntroMobile2')}
  />
);

export default IntroMobile1Screen;
