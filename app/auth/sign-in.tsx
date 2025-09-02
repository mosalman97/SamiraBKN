import { useState } from "react";
import {
  Text,
  KeyboardAvoidingView,
  Platform,
  View,
  Image,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

import { Container, CustomButton, FormInput } from "@/components";
import { images } from "@/themes";
import useAuthStore from "@/stores/Auth";
const SignIn = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isEnabled, setIsEnabled] = useState(false);
  const [showPassword, SetShowPassword] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  const { signinWithEmail } = useAuthStore();
  return (
    <Container>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="flex-1 pt-[120]">
          <View style={styles.imageContainer}>
            <View className="w-[116] h-[114] mb-[30]">
              <Image
                source={images.img_logo}
                className="w-[100%] h-[100%]"
                resizeMode="contain"
              />
            </View>
          </View>
          <View className="px-[28]">
            <Text
              style={{
                fontFamily: "ABeeZee-Italic",
              }}
              className="text-black text-2xl  text-left mb-[23]"
            >
              Log in
            </Text>
            <FormInput
              placeHolder="Email"
              leftIcon={images.icon_email}
              containerStyle={styles.inputStyle}
              value={email}
              changeText={setEmail}
            />
            <FormInput
              placeHolder="Password"
              leftIcon={images.icon_pwd}
              rightIcon={
                showPassword ? images.icon_showpwd : images.icon_hidepwd
              }
              containerStyle={styles.inputStyle}
              value={password}
              changeText={setPassword}
              secureText={showPassword ? false : true}
              rightIconOnPress={() => {
                SetShowPassword(!showPassword);
              }}
            />
            <View className="flex-row justify-between items-center mb-[30]">
              <View className="flex-row  items-center">
                <Switch
                  trackColor={{ false: "#767577", true: "#6C47BA" }}
                  thumbColor={"#fffff"}
                  ios_backgroundColor="#ffff"
                  onValueChange={toggleSwitch}
                  value={isEnabled}
                />
                <Text className="ml-[12] text-black text-base font-['ABeeZee-Italic']">
                  Remember me
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  router.push("/auth/resetpassword");
                }}
              >
                <Text
                  style={{
                    fontFamily: "ABeeZee-Italic",
                  }}
                  className="ml-[12] text-black text-base "
                >
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>
            <View className="px-[24]">
              <CustomButton
                title="SIGN IN"
                rightIcon={images.icon_rightarrow}
                onPress={() => {
                  signinWithEmail(email, password, router);
                }}
              />
              <View className="mt-[24] items-center">
                <Text
                  style={{
                    fontFamily: "ABeeZee-Italic",
                  }}
                  className="text-lowlightgrey text-base  mb-[9]"
                >
                  OR
                </Text>
                <Text
                  style={{
                    fontFamily: "ABeeZee-Italic",
                  }}
                  className="text-black text-base"
                >
                  Don't have an account?{"  "}
                  <Text
                    className="text-primary"
                    style={{
                      fontFamily: "ABeeZee-Italic",
                    }}
                  >
                    Contact Us
                  </Text>
                </Text>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  imageContainer: {
    alignSelf: "center",
  },
  inputStyle: {
    marginBottom: 18,
  },
});
