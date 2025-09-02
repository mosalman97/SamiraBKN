import {
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  ViewStyle,
  TextInputProps,
  ImageSourcePropType,
  StyleSheet,
} from "react-native";
import React from "react";

interface FormInputProps {
  leftIcon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  placeHolder: string;
  containerStyle?: ViewStyle;
  inputProps?: TextInputProps;
  iconStyle?: ViewStyle;
  value?: any;
  changeText?: any;
  secureText?: boolean;
  rightIconOnPress?: () => void;
}

const FormInput = ({
  leftIcon,
  rightIcon,
  placeHolder,
  containerStyle,
  inputProps,
  iconStyle,
  value,
  changeText,
  secureText,
  rightIconOnPress,
}: FormInputProps) => {
  return (
    <View
      style={[styles.container, containerStyle]}
      className="flex flex-row items-center  justify-between w-[100%] h-[52] px-[15] rounded-lg"
    >
      <View className="flex flex-row flex-1 items-center">
        {leftIcon && (
          <View style={[iconStyle]} className="w-[22] h-[22] mr-[10px]">
            <Image source={leftIcon} style={styles.iconStyle} />
          </View>
        )}
        <TextInput
          placeholder={placeHolder}
          style={styles.textInput}
          {...inputProps}
          autoCapitalize="none"
          value={value}
          secureTextEntry={secureText}
          onChangeText={(text: any) => changeText(text)}
        />
      </View>
      {rightIcon && (
        <TouchableOpacity
          onPress={rightIconOnPress}
          style={[iconStyle]}
          className="w-[22] h-[22]"
        >
          <Image source={rightIcon} style={styles.iconStyle} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default FormInput;

const styles = StyleSheet.create({
  container: {
    borderWidth: 0.2,
    borderColor: "#807A7A",
    alignItems: "center",
  },
  textInput: {
    flex: 1,
    color: "#807A7A",
    fontSize: 14,
    fontFamily: "Abeezee-Italic",
  },
  iconStyle: {
    width: "100%",
    height: "100%",
  },
});
