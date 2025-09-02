import { useCallback, useState } from "react";
import { Container, CustomButton } from "@/components";
import { images } from "@/themes";
import { View, TouchableOpacity, Image, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import { Video, ResizeMode } from "expo-av";

const Moniter = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isPlay, setIsPlay] = useState(false);
  useFocusEffect(
    useCallback(() => {
      setIsPlay(true);
      return () => {
        setIsPlay(false);
      };
    }, [])
  );

  return (
    <Container>
      <View
        className="flex-1 justify-between"
        style={{
          paddingTop: insets.top + 20,
        }}
      >
        <View>
          <View className="flex-row justify-between items-center px-[22px] mb-[19px]">
            <View className="flex-row items-center justify-center">
              <TouchableOpacity
                className="w-[32px] h-[32px] mr-[12px]"
                onPress={() => {
                  router.back();
                }}
              >
                <Image
                  source={images.icon_leftarrow}
                  className="w-full h-full"
                  tintColor={"black"}
                />
              </TouchableOpacity>
              <Text className="text-black text-[20px] font-abeezeeitalic">
                Live Moniter
              </Text>
            </View>
            <TouchableOpacity className="w-[36px] h-[36px] bg-lightgrey rounded-[10px] justify-center items-center">
              <Image source={images.icon_favourite} tintColor={"white"} />
            </TouchableOpacity>
          </View>
          <View className="items-center mb-[12px]">
            <Text className="text-[35px] font-abeezeeitalic text-black mb-[12px]">
              {"PROCHAIN PASSGE \n DANS -00:12:22"}
            </Text>
            <View className="w-full h-[370px] bg-black">
              {/* <Image
                source={{
                  uri: "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb97Hy-FO4uZicM-R4T8A2Ux01hljhlEQS7caAVJrvay_Gyg6ZMpY_qv7rv2vakmW_zOvupEUS2TStLOMrZcjWmjbuTML0fyxgJtR_E1PRgJgbM3FAJdZ8ujorhj33KPt0eD9Q.jpg?r=042",
                }}
                className="w-full h-full"
                resizeMode="cover"
              /> */}
              <Video
                isLooping={true}
                source={{
                  uri: "https://ythls.armelin.one/channel/UCup3etEdjyF1L3sRbU-rKLw.m3u8",
                }}
                rate={1.0}
                volume={1.0}
                shouldPlay={isPlay}
                style={{ width: "100%", height: "100%" }}
                useNativeControls={true}
              />
            </View>
          </View>
          <View className="flex-row items-center pl-[20px]">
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
        </View>
        <View className="w-full justify-center items-center">
          <CustomButton
            title="EXPORTER LE TABLEAU"
            rightIcon={images.icon_rightarrow}
            containerStyle={{
              width: 271,
              height: 56,
            }}
            textStyle={{
              fontSize: 16,
            }}
          />
        </View>
      </View>
    </Container>
  );
};

export default Moniter;
