import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AlbumsProvider} from './context/AlbumsContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <AlbumsProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </AlbumsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}