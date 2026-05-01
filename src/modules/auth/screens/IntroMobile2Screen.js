import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const TITLE =
  'Book Trusted\nPandit\nfor Every Ritual';

const IntroMobile2Screen = ({ navigation }) => (
  <OnboardingLayout
    variant="heroText"
    useSplashBackground
    title={TITLE}
    description=""
    buttonText="Continue"
    showSkip
    onSkip={() => navigation.navigate('LoginMobile')}
    onPress={() => navigation.navigate('IntroMobile3')}
  />
);

export default IntroMobile2Screen;
