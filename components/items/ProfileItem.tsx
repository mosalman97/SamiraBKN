import {
  View,
  TouchableOpacity,
  Image,
  Text,
  ViewStyle,
  TextStyle,
  ImageSourcePropType,
} from "react-native";

import { images } from "@/themes";

interface ProfileItemProps {
  icon: ImageSourcePropType;
  title: string;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  iconStyle?: ViewStyle;
  onPress?: () => void;
}

const ProfileItem = ({
  icon = images.icon_newprofile,
  title = "Profile",
  containerStyle,
  textStyle,
  iconStyle,
  onPress,
}: ProfileItemProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[containerStyle]}
      className="w-full h-[55] flex-row items-center px-[18px] rounded-2xl bg-gray-200"
    >
      <View style={[iconStyle]} className="w-[23] h-[23]">
        <Image source={icon} className="w-full h-full" tintColor={"#6C47BA"} />
      </View>
      <Text
        style={[textStyle]}
        className="text-[18px] font-abeezeeitalic text-black ml-[16px]"
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ProfileItem;
