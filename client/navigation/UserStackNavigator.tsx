import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import FindWorkersScreen from "@/screens/FindWorkersScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";

export type UserStackParamList = {
  FindWorkers: undefined;
  WorkerDetail: { workerId: string };
};

const Stack = createNativeStackNavigator<UserStackParamList>();

export default function UserStackNavigator() {
  const screenOptions = useScreenOptions();
  const { t } = useApp();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="FindWorkers"
        component={FindWorkersScreen}
        options={{
          headerTitle: t.findWorkers,
        }}
      />
    </Stack.Navigator>
  );
}
