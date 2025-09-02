import { Container, CustomButton } from "@/components";
import { View, Image, Text } from "react-native";
import { useRouter } from "expo-router";

const OrderSuccess = () => {
  const route = useRouter();
  return (
    <Container>
      <View className="flex-1 justify-center items-center">
        <View
          className="w-[90%] h-[250px] bg-primary items-center"
          style={{
            borderRadius: 15,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 3,
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 12,
          }}
        >
          <View className="w-[80px] h-[80px] mb-[16px]">
            <Image
              source={require("../../assets/images/icon-orderplaced.png")}
              className="w-full h-full"
            />
          </View>
          <Text className="font-abeezeeitalic text-white text-[18px]  mb-[16px]">
            Your Order Has Been Placed!
          </Text>
          <CustomButton
            title="HOME"
            containerStyle={{ backgroundColor: "white", width: 180 }}
            textStyle={{ color: "black" }}
            onPress={() => {
              route.replace("/root/tabs/home");
            }}
          />
        </View>
      </View>
    </Container>
  );
};

export default OrderSuccess;
