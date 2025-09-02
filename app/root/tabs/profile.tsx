import { View, Text, Image, FlatList } from "react-native";
import { useRouter } from "expo-router";

import { images } from "@/themes";
import { Container, ProfileItem } from "@/components";
import useAuthStore from "@/stores/Auth";

// data
const data = [
  {
    id: 1,
    title: "Profile",
    icon: images.icon_newprofile,
  },
  {
    id: 2,
    title: "Bookings",
    icon: images.icon_booking,
  },
  {
    id: 3,
    title: "Favoris",
    icon: images.icon_favourite,
  },
  {
    id: 4,
    title: "Notification",
    icon: images.icon_notification,
  },
  {
    id: 5,
    title: "Settings",
    icon: images.icon_settings,
  },
  {
    id: 6,
    title: "Helps & FAQs",
    icon: images.icon_faq,
  },
  {
    id: 7,
    title: "Sign Out",
    icon: images.icon_signout,
  },
];
const Profile = () => {
  const { signOut } = useAuthStore();
  const router = useRouter();
  return (
    <Container>
      <View className="flex-1">
        <FlatList
          contentContainerStyle={{
            justifyContent: "center",
            paddingHorizontal: 28,
            paddingTop: 85,
          }}
          data={data}
          renderItem={({ item, index }) => (
            <ProfileItem
              key={index}
              title={item.title}
              icon={item.icon}
              containerStyle={{ marginBottom: 18 }}
              onPress={() => {
                if (item.id === 7) {
                  signOut(router);
                }
              }}
            />
          )}
          ListHeaderComponent={
            <View className="items-center mb-[16px]">
              <View className="w-[100px] h-[100px] mb-[16] rounded-3xl">
                <Image
                  source={images.img_profile}
                  className="w-full h-full"
                  resizeMode="cover"
                  style={{ overflow: "hidden" }}
                />
              </View>
              <Text className="text-center font-abeezeeitalic  text-[22px] text-black">
                OOREDOO - MarketingDEP
              </Text>
            </View>
          }
        />
      </View>
    </Container>
  );
};

export default Profile;
