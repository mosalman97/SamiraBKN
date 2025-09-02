import { Container } from "@/components";
import { images } from "@/themes";
import { router } from "expo-router";
import {
  View,
  TouchableOpacity,
  Image,
  Text,
  FlatList,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const data = [{ id: 1 }, { id: 2 }, { id: 3 }];

const Home = () => {
  const insets = useSafeAreaInsets();
  return (
    <Container>
      <View className="w-[100%] h-[22%] bg-primary justify-center rounded-bl-3xl rounded-br-3xl">
        <View className="flex-row justify-between items-center px-[24] mt-[6%] mb-[21]">
          <TouchableOpacity className="w-[20] h-[20]">
            <Image source={images.icon_sidemenu} className="w-full h-full" />
          </TouchableOpacity>
          <TouchableOpacity className="flex-row items-center">
            <Text className="text-white text-[12px] font-['ABeeZee-Italic'] mr-[10]">
              RAMADHAN
            </Text>
            <View className="w-[13] h-[5]">
              <Image source={images.icon_dropdown} className="w-full h-full" />
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="w-[36] h-[36] justify-center items-center rounded-full bg-white/20">
            <View className="w-[20] h-[20]">
              <Image source={images.icon_bell} className="w-full h-full" />
            </View>
          </TouchableOpacity>
        </View>
        <View className="flex-row px-[24] justify-between items-center">
          <TouchableOpacity className="flex-row items-center">
            <View className="w-[24] h-[24] mr-[17]">
              <Image source={images.icon_search} className="w-full h-full" />
            </View>
            <Text className="text-lowlightgrey font-['ABeeZee-Italic'] text-[22px]">
              Search...
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row justify-center items-center  bg-filterblue rounded-3xl px-[12] py-[8]">
            <View className="w-[26] h-[26] mr-[6]">
              <Image source={images.icon_filter} className="w-full h-full" />
            </View>
            <Text className="text-white text-[12] font-['ABeeZee-Italic']">
              Filters
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      >
        <View className="pt-[21px]">
          <View className="flex-row justify-between items-center px-[24] mb-[16px]">
            <Text className="text-[18px] text-black font-['ABeeZee-Italic']">
              Upcoming Programs
            </Text>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-[14px] text-lightgrey font-['ABeeZee-Italic']">
                See All
              </Text>
              <View className="w-[6px] h-[9px] ml-[5px]">
                <Image source={images.icon_more} className="w-full h-full" />
              </View>
            </TouchableOpacity>
          </View>
          <FlatList
            contentContainerStyle={{
              marginLeft: 24,
              paddingRight: 24,
            }}
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  router.push("/root/programdetails");
                }}
                hitSlop={0.6}
                style={{
                  width: 237,
                  height: 245,
                  marginBottom: 12,
                  borderRadius: 12,
                  backgroundColor: "white",
                  paddingHorizontal: 10,
                  paddingTop: 9,
                  shadowColor: "#000", // Shadow settings
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 5, // For Android box shadow
                  marginRight: 16,
                }}
              >
                <View className="w-full h-[131px]  mb-[14px] rounded-xl overflow-hidden">
                  <Image
                    source={{
                      uri: "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb97Hy-FO4uZicM-R4T8A2Ux01hljhlEQS7caAVJrvay_Gyg6ZMpY_qv7rv2vakmW_zOvupEUS2TStLOMrZcjWmjbuTML0fyxgJtR_E1PRgJgbM3FAJdZ8ujorhj33KPt0eD9Q.jpg?r=042",
                    }}
                    className="w-full h-full "
                    resizeMode="cover"
                  />
                </View>
                <Text className="text-[18px] text-black font-['ABeeZee-Italic'] mb-[12px]">
                  Dmou3 Lwlia
                </Text>
                <View className="flex-row items-center px-[6px]">
                  <View className="flex-row mr-[14px]">
                    <View className="w-[24px] h-[24px]">
                      <Image
                        source={images.img_act_one}
                        className="w-full h-full"
                      />
                    </View>
                    <View className="w-[24px] h-[24px] absolute left-8">
                      <Image
                        source={images.img_act_two}
                        className="w-full h-full"
                      />
                    </View>
                    <View className="w-[24px] h-[24px] absolute  left-4">
                      <Image
                        source={images.img_act_three}
                        className="w-full h-full"
                      />
                    </View>
                  </View>
                  <Text className="text-[12px] text-filterblue font-['ABeeZee-Italic'] ml-[32px]">
                    DRAMA
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
          <View className="px-[24] mt-[29px]">
            <View className="w-full h-[127px] bg-[#b3f6f9] rounded-xl">
              <View className="flex-row justify-between">
                <View className="pt-[13px] pl-[18px] py-[18px]">
                  <Text className="text-[18px] text-black font-['ABeeZee-Italic'] mb-[6px]">
                    Invite your partners
                  </Text>
                  <Text className="text-[14px] text-lightgrey font-['ABeeZee-Italic'] mb-[14px]">
                    Get ...
                  </Text>
                  <TouchableOpacity className="w-[72px] h-[32px] bg-[#00F8FF] justify-center items-center rounded-md">
                    <Text className="text-[12px] font-['ABeeZee-Italic'] text-white">
                      INVITE
                    </Text>
                  </TouchableOpacity>
                </View>

                <Image
                  source={images.img_invite}
                  className="w-[290px] h-[170px] absolute right-[-16px] " // Adjusted dimensions
                  resizeMode="contain" // Adjust to cover or contain, based on preference
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </Container>
  );
};

export default Home;
