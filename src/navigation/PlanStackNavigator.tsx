import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlanScreen } from '../screens/PlanScreen';
import { SummaryScreen } from '../screens/SummaryScreen';
import { PlanStackParamList } from './types';

const PlanStack = createNativeStackNavigator<PlanStackParamList>();

export function PlanStackNavigator() {
  return (
    <PlanStack.Navigator screenOptions={{ headerShown: false }}>
      <PlanStack.Screen name="PlanHome" component={PlanScreen} />
      <PlanStack.Screen
        name="Summary"
        component={SummaryScreen}
        options={{
          animation: 'slide_from_right',
        }}
      />
    </PlanStack.Navigator>
  );
}
