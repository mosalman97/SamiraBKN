import {
  View,
  Image,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { OtpInput } from "react-native-otp-entry";

import { Container, CustomButton } from "@/components";
import { images } from "@/themes";

const Verification = () => {
  const route = useRouter();
  return (
    <Container>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="flex-1 pt-[60]">
          <View className="px-[28]">
            <TouchableOpacity className="w-[22] h-[22] mb-[21]">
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
                Verification
              </Text>
              <Text
                style={{ fontSize: 15, lineHeight: 23 }}
                className="text-black  font-['ABeeZee-Italic'] "
              >
                We’ve send you the verification{"\n"}code on +213 550 000 001
              </Text>
            </View>
            <OtpInput
              type="numeric"
              numberOfDigits={4}
              focusStickBlinkingDuration={500}
              onTextChange={(text) => console.log(text)}
              onFilled={(text) => console.log(`OTP is ${text}`)}
              theme={{
                pinCodeContainerStyle: {
                  width: 55,
                  height: 55,
                },
                focusStickStyle: {
                  backgroundColor: "#DADADA",
                  width: 18,
                  height: 2,
                },
                focusedPinCodeContainerStyle: {
                  borderColor: "#6C47BA",
                  borderWidth: 1.2,
                },
              }}
            />
            <View className="px-[24] mt-[40] items-center">
              <CustomButton
                title="CONTINUE"
                rightIcon={images.icon_rightarrow}
                onPress={() => {
                  route.push("/root/tabs/home");
                }}
              />
              <Text className="text-black font-['ABeeZee-Italic'] text-base mt-[21]">
                Re-send code in <Text className="text-primary">0:20</Text>
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
};

export default Verification;
