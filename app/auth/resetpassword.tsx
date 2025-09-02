import { View, Image, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import { Container, CustomButton, FormInput } from "@/components";
import { images } from "@/themes";

const ResetPassword = () => {
  const router = useRouter();
  return (
    <Container>
      <View className="flex-1 pt-[60]">
        <View className="px-[28]">
          <TouchableOpacity
            className="w-[22] h-[22] mb-[21]"
            onPress={() => {
              router.back();
            }}
          >
            <Image
              source={images.icon_leftarrow}
              className="w-[100%] h-[100%]"
            />
          </TouchableOpacity>
          <View className="mb-[27]">
            <Text
              style={{ fontSize: 24 }}
              className="text-black font-['ABeeZee-Italic']  mb-[14]"
            >
              Reset Password
            </Text>
            <Text
              style={{ fontSize: 15, lineHeight: 23 }}
              className="text-black font-['ABeeZee-Italic']"
            >
              Please enter your email address to{"\n"}request a password reset
            </Text>
          </View>
          <FormInput placeHolder="email" leftIcon={images.icon_email} />
          <View className="px-[24] mt-[40] items-center">
            <CustomButton title="RESET" rightIcon={images.icon_rightarrow} />
          </View>
        </View>
      </View>
    </Container>
  );
};

export default ResetPassword;
