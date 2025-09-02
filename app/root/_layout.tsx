import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen name="tabs" options={{ headerShown: false }} />
      <Stack.Screen name="calendarscreen" options={{ headerShown: false }} />
      <Stack.Screen name="revieworder" options={{ headerShown: false }} />
      <Stack.Screen name="paymentscan" options={{ headerShown: false }} />
      <Stack.Screen name="ordersuccess" options={{ headerShown: false }} />
      <Stack.Screen name="programdetails" options={{ headerShown: false }} />
      <Stack.Screen name="packdetails" options={{ headerShown: false }} />
    </Stack>
  );
};

export default Layout;
