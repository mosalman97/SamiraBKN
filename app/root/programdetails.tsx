import { Container, CustomButton } from "@/components";
import { images } from "@/themes";
import { Image, View, TouchableOpacity, Text, Platform } from "react-native";
import { ScrollView } from "react-native-virtualized-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const ProgramDetails = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <Container>
      <View
        style={{
          paddingBottom:
            Platform.OS === "android" ? insets.bottom + `${5}%` : insets.bottom,
        }}
        className={`flex-1 justify-between relative`}
      >
        <View className="w-full h-[32%]">
          <Image
            source={{
              uri: "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb97Hy-FO4uZicM-R4T8A2Ux01hljhlEQS7caAVJrvay_Gyg6ZMpY_qv7rv2vakmW_zOvupEUS2TStLOMrZcjWmjbuTML0fyxgJtR_E1PRgJgbM3FAJdZ8ujorhj33KPt0eD9Q.jpg?r=042",
            }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="flex-row justify-between items-center absolute px-[24px] top-[18%] w-full">
            <TouchableOpacity
              className="w-[32px] h-[32px]"
              onPress={() => {
                router.back();
              }}
            >
              <Image
                source={images.icon_leftarrow}
                className="w-full h-full"
                tintColor={"white"}
              />
            </TouchableOpacity>
            <TouchableOpacity className="w-[36px] h-[36px] bg-lightgrey rounded-[10px] justify-center items-center">
              <Image source={images.icon_favourite} tintColor={"white"} />
            </TouchableOpacity>
          </View>
          <View
            className="w-full justify-center items-center"
            style={{ zIndex: 100 }}
          >
            <View
              className="w-[295px] h-[50px]  px-[12px] flex-row justify-between items-center"
              style={{
                borderRadius: 20,
                backgroundColor: "white",
                shadowColor: "#000", // Shadow settings
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 5,
                position: "absolute",
                bottom: -16,
                zIndex: 1000,
              }}
            >
              <View className="flex-row items-center">
                <View className="flex-row pr-[45px] ">
                  <View className="w-[30px] h-[30px]">
                    <Image
                      source={images.img_act_one}
                      className="w-full h-full"
                    />
                  </View>
                  <View className="w-[30px] h-[30px] absolute left-8">
                    <Image
                      source={images.img_act_two}
                      className="w-full h-full"
                    />
                  </View>
                  <View className="w-[30px] h-[30px] absolute  left-4">
                    <Image
                      source={images.img_act_three}
                      className="w-full h-full"
                    />
                  </View>
                </View>
                <Text className="text-primary text-[15px] font-abeezeeitalic">
                  +10 stars
                </Text>
              </View>
              <TouchableOpacity className="w-[67px] h-[28px] bg-primary justify-center items-center rounded-[7px]">
                <Text className="text-white font-abeezeeitalic font-[12px]">
                  Cast
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="z-10 mt-[16px]"
        >
          <View className="flex-1 px-[21px] py-[16px] mt-[30px]">
            <Text className="font-abeezeeitalic text-[35px] text-black mb-[35px] z-10">
              Dmou3 Lwlia
            </Text>
            <View className="mb-[21px]">
              <View className="flex-row items-center mb-[18px]">
                <View className="w-[48px] h-[48px] justify-center items-center rounded-[10px] bg-lightgrey">
                  <View className="w-[30px] h-[30px]">
                    <Image
                      source={images.icon_calendar}
                      tintColor={"#6C47BA"}
                      className="w-full h-full"
                    />
                  </View>
                </View>
                <View className="ml-[14px]">
                  <Text className="text-black font-abeezeeitalic text-[16px] mb-[6px]">
                    14 Fevrier, 2025
                  </Text>
                  <Text className="text-secondaryText font-abeezeeitalic text-[12px]">
                    Daily, 7:00PM - 7:40PM
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center mb-[18px]">
                <View className="w-[48px] h-[48px] justify-center items-center rounded-[10px] bg-lightgrey">
                  <View className="w-[30px] h-[30px]">
                    <Image
                      source={images.icon_explore}
                      tintColor={"#6C47BA"}
                      className="w-full h-full"
                    />
                  </View>
                </View>
                <View className="ml-[14px]">
                  <Text className="text-black font-abeezeeitalic text-[16px] mb-[6px]">
                    SAMIRA TV
                  </Text>
                  <Text className="text-secondaryText font-abeezeeitalic text-[12px]">
                    TV,WEB,DIGITAL
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="w-[48px] h-[48px] justify-center items-center rounded-[10px] overflow-hidden bg-lightgrey">
                    <Image
                      source={images.test_profilepic}
                      className="w-full h-full"
                    />
                  </View>
                  <View className="ml-[14px]">
                    <Text className="text-black font-abeezeeitalic text-[16px] mb-[6px]">
                      NADJIB FOUZI OULEBSIR
                    </Text>
                    <Text className="text-secondaryText font-abeezeeitalic text-[12px]">
                      DIRECTOR
                    </Text>
                  </View>
                </View>
                <TouchableOpacity className="w-[60] h-[28] bg-lowlightgrey justify-center items-center rounded-[7px]">
                  <Text className="text-primary text-[12px] font-abeezeeitalic">
                    Details
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <Text className="text-black font-abeezeeitalic text-[18px] mb-[14px]">
                Synopsis
              </Text>
              <Text className="text-black text-[12px] font-abeezeeitalic leading-6">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui
                blanditiis praesentium voluptatum deleniti atque corrupti quos
                dolores et quas molestias excepturi sint occaecati cupiditate
                non provident, similique sunt in culpa qui officia deserunt
                mollitia animi, id est laborum et dolorum fuga. Et harum quidem
                rerum facilis est et expedita distinctio. Nam libero tempore,
                cum soluta nobis est eligendi optio cumque nihil impedit quo
                minus id quod maxime placeat facere possimus, omnis voluptas
                assumenda est.
              </Text>
            </View>
          </View>
        </ScrollView>
        <View className="items-center">
          <CustomButton
            title="PACKS"
            rightIcon={images.icon_rightarrow}
            containerStyle={{ width: 180 }}
            onPress={() => {
              router.push("/root/packdetails");
            }}
          />
        </View>
      </View>
    </Container>
  );
};

export default ProgramDetails;
