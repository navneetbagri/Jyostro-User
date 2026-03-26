import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IntroMobile1Screen from './screens/IntroMobile1Screen';
import IntroMobile2Screen from './screens/IntroMobile2Screen';
import IntroMobile3Screen from './screens/IntroMobile3Screen';
import LoginMobileScreen from './screens/LoginMobileScreen';
import OtpVerificationScreen from './screens/OtpVerificationScreen';
import MobileSuccessScreen from './screens/MobileSuccessScreen';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => (
  <Stack.Navigator initialRouteName="IntroMobile1">
    <Stack.Screen
      name="IntroMobile1"
      component={IntroMobile1Screen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="IntroMobile2"
      component={IntroMobile2Screen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="IntroMobile3"
      component={IntroMobile3Screen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="LoginMobile"
      component={LoginMobileScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="OtpVerification"
      component={OtpVerificationScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="MobileSuccess"
      component={MobileSuccessScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default AuthNavigator;

