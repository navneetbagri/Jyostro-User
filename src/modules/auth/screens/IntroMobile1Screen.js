import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const IntroMobile1Screen = ({ navigation }) => (
  <OnboardingLayout
    title="Intro with mobile"
    description=""
    buttonText="Continue"
    onPress={() => navigation.navigate('IntroMobile2')}
  />
);

export default IntroMobile1Screen;

