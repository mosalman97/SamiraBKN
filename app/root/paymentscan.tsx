import { Container, CustomButton } from "@/components";
import { useState, useEffect, useRef } from "react";
import {
  View,
  Image,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { images } from "@/themes";
import { Camera, CameraType } from "expo-camera/legacy";
import { useLocalSearchParams } from "expo-router";
import useAuthStore from "@/stores/Auth";

const PaymentScan = () => {
  const { dealdocid } = useLocalSearchParams();
  const [type, setType] = useState(CameraType.back);
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [isCameraReady, setIsCameraReady] = useState(false);
  const insets = useSafeAreaInsets();
  const cameraRef = useRef(null);
  const { updatePayment } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    requestPermission();
  }, []); // Run only once to request permissions

  const capturePhoto = async () => {
    if (cameraRef.current && isCameraReady) {
      try {
        const photo = await cameraRef.current.takePictureAsync(); // Capture the photo
        console.log(photo.uri);
        await updatePayment(router, photo.uri, dealdocid); // Call your payment update function
      } catch (error) {
        console.log("Error capturing photo: ", error);
      }
    } else {
      console.log("Camera is not ready");
    }
  };

  if (!permission) {
    return <View />; // Render nothing if no permission state
  }

  if (!permission.granted) {
    return (
      <View style={styles.centeredView}>
        <Text>Camera access is required to scan the document.</Text>
      </View>
    );
  }

  return (
    <Container>
      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          justifyContent: "space-between",
          paddingBottom: insets.bottom + 12,
        }}
      >
        {/* Back arrow */}
        <TouchableOpacity
          className="w-[22] h-[22]"
          onPress={() => {
            router.back();
          }}
        >
          <Image source={images.icon_leftarrow} className="w-full h-full" />
        </TouchableOpacity>
        {/* Camera and scanning text */}
        <View>
          <Text className="text-black text-center font-['ABeeZee-Italic'] text-[16px] mb-[12px]">
            SCANNEZ LE BON DE COMMANDE
          </Text>
          {permission.granted ? (
            <Camera
              ratio="16:9"
              style={{ height: 530, width: "100%" }}
              type={type}
              ref={cameraRef}
              autoFocus={"off"}
              onCameraReady={() => setIsCameraReady(true)} // Detect camera readiness
            />
          ) : (
            <ActivityIndicator size="large" color="#0000ff" /> // Loading indicator
          )}
        </View>
        {/* Capture button */}
        <CustomButton
          title="Pay!"
          rightIcon={images.icon_rightarrow}
          onPress={capturePhoto}
        />
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default PaymentScan;
