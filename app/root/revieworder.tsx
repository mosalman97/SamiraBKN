import { Container, CustomButton } from "@/components";
import { images } from "@/themes";
import { View, TouchableOpacity, Image, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";

const ReviewOrder = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { title, endDate, startDate, time, dealdocid } = useLocalSearchParams();
  return (
    <Container>
      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          justifyContent: "space-between",
          paddingBottom: insets.bottom + 12,
        }}
      >
        <View>
          <View className=" flex-row items-center mb-[20px]">
            <TouchableOpacity
              className="w-[22] h-[22]"
              onPress={() => {
                router.back();
              }}
            >
              <Image source={images.icon_leftarrow} className="w-full h-full" />
            </TouchableOpacity>
            <Text className="text-black text-[18px] font-['ABeeZee-Italic']  ml-[16px]">
              Order Review
            </Text>
          </View>
          <View className="flex-row">
            <View className="w-[120] h-[120] overflow-hidden rounded-xl">
              <Image
                source={{
                  uri: "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb97Hy-FO4uZicM-R4T8A2Ux01hljhlEQS7caAVJrvay_Gyg6ZMpY_qv7rv2vakmW_zOvupEUS2TStLOMrZcjWmjbuTML0fyxgJtR_E1PRgJgbM3FAJdZ8ujorhj33KPt0eD9Q.jpg?r=042",
                }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            <View className="ml-[16px]">
              <Text className="text-[18px] text-primary font-['ABeeZee-Italic']  mb-[6px]">
                {title}
              </Text>
              <Text className="text-[16px] text-primary font-['ABeeZee-Italic']  mb-[6px]">
                {startDate}
              </Text>
              {endDate != null ? (
                <Text className="text-[16px] text-primary font-['ABeeZee-Italic']  mb-[6px]">
                  {endDate}
                </Text>
              ) : (
                ""
              )}
              <Text className="text-[16px] text-primary font-['ABeeZee-Italic']  mb-[6px]">
                {time}
              </Text>
            </View>
          </View>
        </View>
        <CustomButton
          title={"VALIDATE"}
          rightIcon={images.icon_rightarrow}
          onPress={() => {
            router.replace(`/root/paymentscan?dealdocid=${dealdocid}`);
          }}
        />
      </View>
    </Container>
  );
};

export default ReviewOrder;
