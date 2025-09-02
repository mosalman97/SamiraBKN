import { useState, useRef } from "react";
import { Image, View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Swiper from "react-native-swiper";
import { LinearGradient } from "expo-linear-gradient";

import { Container } from "@/components";
import { images } from "@/themes";

const data = [
  {
    id: 1,
    title: "Application pour achat de\npack publicitaire",
    subTitle:
      "In publishing and graphic design, Lorem\nis a placeholder text commonly ",
    image: images.img_iphonex,
  },
  {
    id: 2,
    title: "Application pour achat de\npack publicitaire",
    subTitle:
      "In publishing and graphic design, Lorem\nis a placeholder text commonly ",
    image: images.img_iphonex,
  },
  {
    id: 3,
    title: "Application pour achat de\npack publicitaire",
    subTitle:
      "In publishing and graphic design, Lorem\nis a placeholder text commonly ",
    image: images.img_iphonex,
  },
];
const Welcome = () => {
  const router = useRouter();
  const swipeRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastslide = activeIndex === data.length - 1;

  return (
    <Container>
      <View className="flex-1 items-center justify-center">
        <Swiper
          ref={swipeRef}
          loop={false}
          dot={false}
          showsPagination={false}
          onIndexChanged={(index) => setActiveIndex(index)}
        >
          {data?.map((item, index) => {
            return (
              <View
                className="flex-1 justify-between items-center"
                key={item.id}
              >
                <View className="flex-1 justify-center items-center pt-[40%]">
                  <View className="w-[270] h-[538.5]">
                    <Image
                      source={images.img_iphonex}
                      className="w-[100%] h-[100%]"
                      resizeMode="contain"
                    />
                    <LinearGradient
                      className="absolute bottom-0 left-0 right-0 h-[40%]"
                      colors={[
                        "rgba(255,255,255,0)",
                        "rgba(255,255,255,0.5)",
                        "rgba(255,255,255,0.8)",
                        "rgba(255,255,255,1)",
                      ]}
                    />
                  </View>
                </View>
                <View
                  style={{
                    borderTopRightRadius: 40,
                    borderTopLeftRadius: 40,
                  }}
                  className="w-[100%] h-[288] bg-primary pt-[40px] pb-[37px] px-[45px]"
                >
                  <View className="justify-center items-center mb-[55px]">
                    <Text className="text-white text-[22px] text-center font-['ABeeZee-Italic']  mb-[16px]">
                      {item.title}
                    </Text>
                    <Text className="text-white font-abeezeeitalic font text-[15px] font-['ABeeZee-Italic']  text-center leading-5">
                      {item.subTitle}
                    </Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <TouchableOpacity>
                      <Text
                        className={`text-white font-['ABeeZee-Italic']  text-[18px]  ${
                          activeIndex === 0 && "opacity-40"
                        }`}
                      >
                        Skip
                      </Text>
                    </TouchableOpacity>
                    <View className="flex-row">
                      {data?.map((item, index) => {
                        return (
                          <View
                            key={item.id}
                            className={`w-[9px] h-[9px] rounded-full bg-white ml-2  ${
                              index !== activeIndex && "opacity-40"
                            } `}
                          ></View>
                        );
                      })}
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        if (lastslide) {
                          router.push("/auth/sign-in");
                        } else {
                          swipeRef?.current?.scrollTo(activeIndex + 1);
                        }
                      }}
                    >
                      <Text className="text-white font-['ABeeZee-Italic']  text-[18px]">
                        Next
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </Swiper>
      </View>
    </Container>
  );
};

export default Welcome;
