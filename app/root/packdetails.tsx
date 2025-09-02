import { TouchableOpacity, View, Image, Text, FlatList } from "react-native";
import { Container } from "@/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { images } from "@/themes";
import { useRouter } from "expo-router";

const packs = [
  {
    id: 1,
    pack: "Bronze",
    icon: images.icon_bronze,
  },
  {
    id: 2,
    pack: "Silver",
    icon: images.icon_silver,
  },
  {
    id: 3,
    pack: "Gold",
    icon: images.icon_gold,
  },
  {
    id: 4,
    pack: "Platinum",
    icon: images.icon_platinum,
  },
];

const PackDetails = () => {
  const insets = useSafeAreaInsets();
  const route = useRouter();
  return (
    <Container>
      <View
        className="flex-1"
        style={{
          paddingTop: insets.top + 15,
          paddingBottom: insets.bottom,
        }}
      >
        <View className="flex-row justify-between items-center px-[24px]">
          <TouchableOpacity
            className="w-[30px] h-[30px]"
            onPress={() => {
              route.back();
            }}
          >
            <Image
              source={images.icon_leftarrow}
              className="w-full h-full"
              tintColor={"black"}
            />
          </TouchableOpacity>
          <TouchableOpacity className="w-[30px] h-[30px]">
            <Image
              source={images.icon_more_pack}
              className="w-full h-full"
              tintColor={"black"}
            />
          </TouchableOpacity>
        </View>
        <FlatList
          contentContainerStyle={{
            marginBottom: insets.bottom,
            paddingHorizontal: 22,
          }}
          ListHeaderComponent={
            <View>
              <View className="justify-center items-center">
                <View className="w-[96px] h-[96px] rounded-full overflow-hidden mb-[21px]">
                  <Image
                    source={{
                      uri: "https://dnm.nflximg.net/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABb97Hy-FO4uZicM-R4T8A2Ux01hljhlEQS7caAVJrvay_Gyg6ZMpY_qv7rv2vakmW_zOvupEUS2TStLOMrZcjWmjbuTML0fyxgJtR_E1PRgJgbM3FAJdZ8ujorhj33KPt0eD9Q.jpg?r=042",
                    }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                </View>
                <View className="justify-center items-center mb-[25px]">
                  <Text className="text-[24px] font-abeezeeitalic text-black mb-[10px]">
                    Dmou3 lwlia
                  </Text>
                  <Text className="text-[16px] font-abeezeeitalic text-black mb-[6px]">
                    8 300 215
                  </Text>
                  <Text className="text-[14px] font-abeezeeitalic text-lowlightgrey">
                    Following
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between px-[16px] mb-[20px]">
                <TouchableOpacity className="w-[150px] h-[50px] bg-primary justify-center items-center rounded-lg">
                  <Text className="text-white font-abeezeeitalic text-[16px]">
                    ORDER
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity className="w-[150px] h-[50px] bg-white justify-center items-center rounded-lg border-2 border-primary">
                  <Text className="text-primary font-abeezeeitalic text-[16px]">
                    DETAILS
                  </Text>
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center justify-center mb-[24px]">
                <TouchableOpacity className="mr-[18px] w-[47px] h-[19px] flex-col justify-center items-center">
                  <Text className="text-[16px] font-abeezeeitalic text-primary">
                    PACKS
                  </Text>
                  <View className="w-[50px] h-[3px] bg-primary"></View>
                </TouchableOpacity>
                <TouchableOpacity className="w-[53px] h-[19px]">
                  <Text className="text-[16px] font-abeezeeitalic text-primary flex-col justify-center items-center">
                    ABOUT
                  </Text>
                  <View className="w-[50px] h-[3px] bg-primary"></View>
                </TouchableOpacity>
              </View>
            </View>
          }
          data={packs}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="w-full h-[112px] flex-row justify-start items-center mb-[16px] pl-[20px]"
              style={{
                borderRadius: 12,
                backgroundColor: "white",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 5,
              }}
              onPress={() => {
                route.push("/root/calendarscreen");
              }}
            >
              <View className="w-[52px] h-[52px] mr-[16px]">
                <Image source={item.icon} className="w-full h-full" />
              </View>
              <Text className="text-[24px] font-abeezeeitalic text-black">
                {item.pack} Pack
              </Text>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
        <View></View>
      </View>
    </Container>
  );
};

export default PackDetails;
