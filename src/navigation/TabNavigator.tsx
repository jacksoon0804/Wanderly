import React, { useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Compass, Route } from 'lucide-react-native';
import { ExploreScreen } from '../screens/ExploreScreen';
import { PlanStackNavigator } from './PlanStackNavigator';
import { usePlanStore } from '../store/usePlanStore';
import { WanderlyTabBar } from './WanderlyTabBar';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderTabBar(props: React.ComponentProps<typeof WanderlyTabBar>) {
  return <WanderlyTabBar {...props} />;
}

export function TabNavigator() {
  const planCount = usePlanStore((s) => s.count());

  const screenOptions = useMemo(
    () => ({
      headerShown: false as const,
      lazy: false,
      freezeOnBlur: false,
      animation: 'none' as const,
    }),
    [],
  );

  return (
    <Tab.Navigator
      initialRouteName="Explore"
      tabBar={renderTabBar}
      screenOptions={screenOptions}
    >
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: ({ color, size, focused }) => (
            <Compass
              size={focused ? size + 1 : size}
              color={color}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Plan"
        component={PlanStackNavigator}
        options={{
          tabBarLabel: 'My Plan',
          tabBarBadge: planCount > 0 ? planCount : undefined,
          tabBarIcon: ({ color, size, focused }) => (
            <Route
              size={focused ? size + 1 : size}
              color={color}
              strokeWidth={focused ? 2.5 : 2}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
