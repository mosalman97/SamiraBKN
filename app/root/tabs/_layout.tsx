import { Image, View, Text, TouchableOpacity } from "react-native";
import { Tabs, useRouter } from "expo-router";
import { images } from "@/themes";

// Tab icon component
const TabIcon = ({ source, focused }: { source: any; focused?: boolean }) => (
  <View className="w-[26px] h-[26px]">
    <Image
      source={source}
      resizeMode="contain"
      className="w-[100%] h-[100%]"
      tintColor={focused ? "#6C47BA" : "#D3D3D3"}
    />
  </View>
);

const Layout = () => {
  const router = useRouter();
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 88,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          paddingBottom: 5,
        },
        tabBarIconStyle: {
          marginTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: false,
          tabBarLabel: ({ focused }) => (
            <Text
              className={`text-[12] font-abeezeeitalic ${
                focused ? "text-primary" : "text-lowlightgrey"
              }`}
            >
              Home
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <TabIcon source={images.icon_explore} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="moniter"
        options={{
          title: "Moniter",
          headerShown: false,
          tabBarLabel: ({ focused }) => (
            <Text
              className={`text-[12] font-abeezeeitalic ${
                focused ? "text-primary" : "text-lowlightgrey"
              }`}
            >
              Moniter
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <TabIcon source={images.icon_live} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarLabel: ({ focused }) => (
            <Text
              className={`text-[12] font-abeezeeitalic ${
                focused ? "text-primary" : "text-lowlightgrey"
              }`}
            >
              Profile
            </Text>
          ),
          tabBarIcon: ({ focused }) => (
            <TabIcon source={images.icon_profile} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;
