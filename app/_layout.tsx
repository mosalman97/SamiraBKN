import { Stack } from "expo-router";
import useAuthStore from "@/stores/Auth";

const Layout = () => {
  const { user, checkIfLogged } = useAuthStore();
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="auth" options={{ headerShown: false }} />
      <Stack.Screen name="root" options={{ headerShown: false }} />
    </Stack>
  );
};

export default Layout;
