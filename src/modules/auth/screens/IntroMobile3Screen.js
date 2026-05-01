import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const TITLE =
  'Thousands of\nfamilies trust our\npandit for sacred\nrituals.';

const IntroMobile3Screen = ({ navigation }) => (
  <OnboardingLayout
    variant="heroText"
    useSplashBackground
    title={TITLE}
    description=""
    buttonText="Continue"
    showSkip
    onSkip={() => navigation.navigate('LoginMobile')}
    onPress={() => navigation.navigate('LoginMobile')}
  />
);

export default IntroMobile3Screen;
