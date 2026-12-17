
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import CustomDrawer from "../../components/navigation/custom-drawer";

import { DrawerMenu } from "../../models/drawer/drawer-item";

import HomeScreen from "./home";
import CalendarScreen from "./calender";
import ScheduleScreen from "./schedule";
import DashboardScreen from "./dashboard";
import ClientScreen from "./clients";
import ServiceScreen from "./services";
import SettingsScreen from "./settings";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName={DrawerMenu.Home}
      drawerContent={(props) => (
        <CustomDrawer {...props} />
      )}
      screenOptions={{
        headerShown: true,
        drawerType: "front",
        drawerStyle: {
          width: 290,
        },
        headerStyle: {
          backgroundColor: "#FFFFFF",
        },
        headerTintColor: "#1E293B",
        swipeEnabled: true,
      }}
    >
      <Drawer.Screen
        name={DrawerMenu.Home}
        component={HomeScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Calendar}
        component={CalendarScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Schedule}
        component={ScheduleScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Dashboard}
        component={DashboardScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Clients}
        component={ClientScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Services}
        component={ServiceScreen}
      />

      <Drawer.Screen
        name={DrawerMenu.Settings}
        component={SettingsScreen}
      />

    </Drawer.Navigator>
  );
};

export default DrawerNavigator;