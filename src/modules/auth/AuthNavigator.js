import React, { useMemo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import IntroMobile1Screen from './screens/IntroMobile1Screen';
import IntroMobile2Screen from './screens/IntroMobile2Screen';
import IntroMobile3Screen from './screens/IntroMobile3Screen';
import LoginMobileScreen from './screens/LoginMobileScreen';
import OtpVerificationScreen from './screens/OtpVerificationScreen';
import LocationPermissionScreen from './screens/LocationPermissionScreen';
import ManualAddressOnboardingScreen from './screens/ManualAddressOnboardingScreen';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  const { isAuthenticated, hasCompletedOnboarding } = useSelector(
    state => state.auth,
  );

  const initialRouteName = useMemo(() => {
    if (isAuthenticated && !hasCompletedOnboarding) {
      return 'LocationPermission';
    }
    return 'LoginMobile';
  }, [isAuthenticated, hasCompletedOnboarding]);

  return (
  <Stack.Navigator
    initialRouteName={initialRouteName}
    screenOptions={{ headerShown: false }}
  >
    <Stack.Screen name="IntroMobile1" component={IntroMobile1Screen} />
    <Stack.Screen name="IntroMobile2" component={IntroMobile2Screen} />
    <Stack.Screen name="IntroMobile3" component={IntroMobile3Screen} />
    <Stack.Screen name="LoginMobile" component={LoginMobileScreen} />
    <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
    <Stack.Screen
      name="LocationPermission"
      component={LocationPermissionScreen}
    />
    <Stack.Screen
      name="ManualAddressOnboarding"
      component={ManualAddressOnboardingScreen}
    />
  </Stack.Navigator>
  );
};

export default AuthNavigator;

