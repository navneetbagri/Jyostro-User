import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import CartFloatingButton from '../components/CartFloatingButton';
import AppNavigator from './AppNavigator';
import AuthNavigator from '../modules/auth/AuthNavigator';
import { navigationRef } from './NavigationService';
import { loadAuthFromStorage } from '../modules/auth/authStorage';
import { setAuthState } from '../redux/slices/authSlice';

const RootNavigator = () => {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);

  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      const storedAuth = await loadAuthFromStorage();
      if (isMounted) {
        dispatch(setAuthState(storedAuth));
        setBootstrapped(true);
      }
    };

    bootstrap();
    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (!bootstrapped) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator />
      </View>
    );
  }

  const showApp = auth?.isAuthenticated && auth?.hasCompletedOnboarding;

  return (
    <NavigationContainer ref={navigationRef}>
      <View style={styles.navShell}>
        {showApp ? <AppNavigator /> : <AuthNavigator />}
        {showApp ? <CartFloatingButton /> : null}
      </View>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  navShell: {
    flex: 1,
  },
});

export default RootNavigator;

