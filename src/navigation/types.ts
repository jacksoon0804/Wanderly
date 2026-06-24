import { NavigatorScreenParams } from '@react-navigation/native';

export type PlanStackParamList = {
  PlanHome: undefined;
  Summary: undefined;
};

export type MainTabParamList = {
  Explore: undefined;
  Plan: NavigatorScreenParams<PlanStackParamList> | undefined;
};

export type RootStackParamList = {
  MainTabs: { screen?: keyof MainTabParamList } | undefined;
  PlaceDetail: { placeId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
