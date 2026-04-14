import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import GalleryScreen from '../screens/GalleryScreen';
import ViewerScreen from '../screens/ViewerScreen';

export type RootStackParamList = {
  Gallery: undefined;
  Viewer: {item: any};
};

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Gallery" component={GalleryScreen} options={{title: 'Library'}} />
      <Stack.Screen name="Viewer" component={ViewerScreen} />
    </Stack.Navigator>
  );
}