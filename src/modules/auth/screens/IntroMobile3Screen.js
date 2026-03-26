import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const IntroMobile3Screen = ({ navigation }) => (
  <OnboardingLayout
    title="Thousands of families trust pandit for sacred rituals."
    description=""
    buttonText="Login"
    onPress={() => navigation.navigate('LoginMobile')}
  />
);

export default IntroMobile3Screen;

