import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Loading } from "../api/components/Screen";
import { useAuth } from "../context/AuthContext";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { RegisterScreen } from "../screens/auth/RegisterScreen";
import { ProfileScreen } from "../screens/common/ProfileScreen";
import { SettingsScreen } from "../screens/common/SettingsScreen";
import { AdminStatisticsScreen } from "../screens/admin/AdminStatisticsScreen";
import { UsersScreen } from "../screens/admin/UsersScreen";
import { SystemSettingsScreen } from "../screens/admin/SystemSettingsScreen";
import { CourierDashboardScreen } from "../screens/courier/CourierDashboardScreen";
import { DeliveryDetailsScreen } from "../screens/courier/DeliveryDetailsScreen";
import { MyDeliveriesScreen } from "../screens/courier/MyDeliveriesScreen";
import { RouteScreen } from "../screens/courier/RouteScreen";
import { AvailableOrdersScreen } from "../screens/courier/AvailableOrdersScreen";
import { CreateOrderScreen } from "../screens/customer/CreateOrderScreen";
import { CustomerHomeScreen } from "../screens/customer/CustomerHomeScreen";
import { OrderDetailsScreen } from "../screens/customer/OrderDetailsScreen";
import { OrderHistoryScreen } from "../screens/customer/OrderHistoryScreen";
import { OrderTrackingScreen } from "../screens/customer/OrderTrackingScreen";
import { AssignCourierScreen } from "../screens/manager/AssignCourierScreen";
import { OrderFiltersScreen } from "../screens/manager/OrderFiltersScreen";
import { OrdersManagementScreen } from "../screens/manager/OrdersManagementScreen";

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Register" }} />
    </Stack.Navigator>
  );
}

function CustomerTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Home" component={CustomerHomeScreen} />
      <Tabs.Screen name="Create" component={CreateOrderScreen} />
      <Tabs.Screen name="Tracking" component={OrderTrackingScreen} />
      <Tabs.Screen name="History" component={OrderHistoryScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function CourierTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Dashboard" component={CourierDashboardScreen} />
      <Tabs.Screen name="Available" component={AvailableOrdersScreen} />
      <Tabs.Screen name="Deliveries" component={MyDeliveriesScreen} />
      <Tabs.Screen name="Route" component={RouteScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function ManagerTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Orders" component={OrdersManagementScreen} />
      <Tabs.Screen name="Assign" component={AssignCourierScreen} />
      <Tabs.Screen name="Filters" component={OrderFiltersScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function AdminTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Users" component={UsersScreen} />
      <Tabs.Screen name="Statistics" component={AdminStatisticsScreen} />
      <Tabs.Screen name="Orders" component={OrdersManagementScreen} />
      <Tabs.Screen name="Settings" component={SystemSettingsScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function RoleTabs() {
  const { user } = useAuth();
  if (user?.role === "COURIER") return <CourierTabs />;
  if (user?.role === "MANAGER") return <ManagerTabs />;
  if (user?.role === "ADMIN") return <AdminTabs />;
  return <CustomerTabs />;
}

export function RootNavigator() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="App" component={RoleTabs} />
          <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
          <Stack.Screen name="DeliveryDetails" component={DeliveryDetailsScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
