import React from 'react';
import OnboardingLayout from './OnboardingLayout';

const IntroMobile2Screen = ({ navigation }) => (
  <OnboardingLayout
    title="Book Trusted Pandit for Every Ritual"
    description=""
    buttonText="Continue"
    onPress={() => navigation.navigate('IntroMobile3')}
  />
);

export default IntroMobile2Screen;

