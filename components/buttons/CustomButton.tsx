import {
  Text,
  TouchableOpacity,
  ViewStyle,
  ImageSourcePropType,
  Image,
  View,
  TextStyle,
} from "react-native";
import React from "react";

interface CustomButtonProps {
  title: string;
  containerStyle?: ViewStyle;
  rightIcon?: ImageSourcePropType;
  onPress?: () => void;
  iconStyle?: ViewStyle;
  textStyle?: TextStyle;
}

const CustomButton = ({
  title,
  containerStyle,
  rightIcon,
  onPress,
  iconStyle,
  textStyle,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity
      style={[containerStyle]}
      className="w-[100%] h-[60px] bg-primary  rounded-xl  flex flex-row justify-between items-center pl-[24px] pr-[18px]"
      hitSlop={0.8}
      onPress={onPress}
    >
      <Text
        style={[textStyle]}
        className="font-abeezeeitalic text-white text-lg"
      >
        {title}
      </Text>
      {rightIcon && (
        <View style={[iconStyle]} className="w-[35px] h-[35px]">
          <Image
            source={rightIcon}
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
