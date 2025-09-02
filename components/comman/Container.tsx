import React from "react";
import { View, Image } from "react-native";
import { images } from "@/themes";

type ContainerProps = {
  children?: any;
  style?: any;
};

const Container = ({ children = null as any, style = {} }: ContainerProps) => {
  return (
    <View style={[style]} className="flex flex-1 bg-white">
      <Image
        className="w-[100%] h-[100%] absolute top-0"
        resizeMode="cover"
        source={images.img_bg}
      />
      {children}
    </View>
  );
};

export default Container;
