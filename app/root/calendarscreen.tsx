import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { ScrollView } from "react-native-virtualized-view";
import { CalendarList, DateData } from "react-native-calendars";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import * as ImagePicker from "expo-image-picker";
import { eachDayOfInterval, format, startOfMonth, endOfMonth } from "date-fns";
import { useRouter, useLocalSearchParams } from "expo-router";

import { Container, CustomButton } from "@/components";
import { images } from "@/themes";
import useAuthStore from "@/stores/Auth";

import {
  ref,
  uploadBytesResumable,
  getStorage,
  getDownloadURL,
} from "firebase/storage";

const RANGE = 2;
const today = new Date();

const CalendarScreen = (props: Props) => {
  const { horizontalView } = props;
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // States
  const [isSelectTimeModal, setIsSelectTimeModal] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>();
  const [selectedMonths, setSelectedMonths] = useState([]);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [uploadingProgress, setUploadingProgress] = useState(0);
  const [video, setVideo] = useState<string | any>(null);
  const { title, category } = useLocalSearchParams();
  const { updateBooking, getBookingData, bookingDetails } = useAuthStore();

  const [selectedRanges, setSelectedRanges] = useState<
    Array<{ start: string; end: string | null }>
  >([]);
  const [startDay, setStartDay] = useState<string | null>(null);
  const [endDay, setEndDay] = useState<string | null>(null);

  const requestPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "We need access to your media.");
    }
  };

  // Request permission and fetch booking data
  useEffect(() => {
    getBookingData(); // Assuming this is asynchronous
  }, [bookingDetails]);

  // Calendar marking logic
  const marked = useMemo(() => {
    const markedDates: Record<string, any> = {};

    bookingDetails.forEach((item) => {
      if (item?.startDate && item?.endDate) {
        eachDayOfInterval({
          start: new Date(item.startDate),
          end: new Date(item.endDate),
        }).forEach((date) => {
          const formattedDate = format(date, "yyyy-MM-dd");
          markedDates[formattedDate] = {
            selected: true,
            color: "green",
            textColor: "white",
            disableTouchEvent: true,
          };
        });
      }
    });

    selectedRanges.forEach(({ start, end }) => {
      if (start && end) {
        eachDayOfInterval({
          start: new Date(start),
          end: new Date(end),
        }).forEach((date) => {
          const formattedDate = format(date, "yyyy-MM-dd");
          markedDates[formattedDate] = {
            selected: true,
            color: "#3865E0",
            textColor: "white",
          };
        });
      }
    });

    return markedDates;
  }, [selectedRanges, bookingDetails]);

  // Handle date selection
  const onDayPress = useCallback((day: DateData) => {
    const selectedDate = new Date(day.dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      Alert.alert("Invalid date", "You cannot select a date before today.");
      return;
    }

    setSelectedRanges((prevRanges) => {
      const lastRange = prevRanges[prevRanges.length - 1];
      const isDateSelected = prevRanges.some(
        ({ start, end }) => start === day.dateString || end === day.dateString
      );

      // Toggle logic
      if (isDateSelected) {
        return prevRanges.filter(
          ({ start, end }) => start !== day.dateString && end !== day.dateString
        );
      }

      if (!lastRange || lastRange.end) {
        return [...prevRanges, { start: day.dateString, end: null }];
      }

      return prevRanges.map((range, idx) =>
        idx === prevRanges.length - 1
          ? { ...range, end: day.dateString }
          : range
      );
    });
  }, []);

  // Handle video upload
  const pickVideo = async () => {
    await requestPermission();
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 1,
      });

      if (!result.canceled && result?.assets?.length > 0) {
        const selectedVideo = result.assets[0];
        const { uri, duration } = selectedVideo;
        setVideo(selectedVideo);
        if (duration <= 90 * 1000) {
          await uploadFile(selectedVideo);
        } else {
          Alert.alert(
            "Video too long",
            "Please select a video that is 1 minute 30 seconds or shorter."
          );
        }
      }
    } catch (error) {
      console.error("Error picking video:", error);
    }
  };

  const uploadFile = async (file: any) => {
    try {
      if (!file || !file.uri) {
        Alert.alert("Invalid file", "Please upload a valid MP4 video file.");
        return;
      }

      const storageRef = ref(
        getStorage(),
        `deals-videos/${file.fileName}-${Date.now()}.mp4`
      );
      const response = await fetch(file.uri);
      const blob = await response.blob();
      const uploadTask = uploadBytesResumable(storageRef, blob);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = Math.floor(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setUploadingProgress(progress);

          if (progress >= 100) {
            setUploadingProgress(0);
          }
        },
        (error) => {
          console.error("Upload failed:", error);
          Alert.alert("Error in video uploading", error.message);
        },
        async () => {
          const downloadURL = await getDownloadURL(storageRef);
          setDownloadUrl(downloadURL);
          Alert.alert("Upload successful!", "The video has been uploaded.");
        }
      );
    } catch (error) {
      console.error("Error uploading video:", error);
      Alert.alert("Error in video uploading");
    }
  };

  const handleButton = () => {
    if (selectedRanges?.length > 0) {
      if (!selectedTime) {
        setIsSelectTimeModal(true);
      } else if (downloadUrl) {
        updateBooking(
          downloadUrl,
          selectedRanges,
          selectedTime,
          "Dmou3 lwlia",
          router
        );
      }
    }
  };
  const hideDatePicker = () => {
    setIsSelectTimeModal(false);
  };

  const handleConfirm = (date: any) => {
    const formattedTime = date?.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setSelectedTime(formattedTime);
    hideDatePicker();
  };

  return (
    <Container>
      <View
        style={{
          flex: 1,
          backgroundColor: "#BDBDBD",
        }}
      >
        <View className="w-full h-[18%] bg-white flex-row justify-center items-center pt-[42px]">
          <TouchableOpacity
            className="w-[22] h-[22]  absolute left-8 bottom-8"
            onPress={() => {
              router.back();
            }}
          >
            <Image source={images.icon_leftarrow} className="w-full h-full " />
          </TouchableOpacity>
          <Text className="text-[18px] text-black font-['ABeeZee-Italic'] ">
            Select Your Booking
          </Text>
        </View>
        <ScrollView style={{ flex: 1 }}>
          {selectedTime && selectedRanges ? (
            <View className="mt-[16px] px-[30px]">
              <Text className="text-[14px] font-['ABeeZee-Italic']  text-center mb-[16px]">
                {"Select a file Your file must not exceed 1m30"}
              </Text>
              {video ? (
                <View className="items-left rounded-md border-2  border-lowlightgrey p-[12px]">
                  {uploadingProgress ? (
                    <Text className="text-[16px] text-black font-['ABeeZee-Italic']  text-center">
                      {uploadingProgress}%
                    </Text>
                  ) : (
                    <Text className="text-[16px] text-black  font-['ABeeZee-Italic'] ">
                      {video?.fileName !== null
                        ? `${video?.fileName}.mp4`
                        : `${Date.now().toFixed()}.mp4`}
                    </Text>
                  )}
                </View>
              ) : (
                <CustomButton
                  title="Upload Your Ad"
                  onPress={() => {
                    pickVideo();
                  }}
                />
              )}
            </View>
          ) : (
            <CalendarList
              scrollEnabled={true}
              current={format(today, "yyyy-MM-dd")}
              pastScrollRange={0}
              futureScrollRange={RANGE}
              markedDates={marked}
              markingType="period"
              onDayPress={onDayPress}
              renderHeader={
                !horizontalView
                  ? renderCustomHeader(
                      setSelectedRanges,
                      selectedMonths,
                      setSelectedMonths,
                      setIsSelectTimeModal
                    )
                  : undefined
              }
              calendarHeight={320}
              horizontal={horizontalView}
              pagingEnabled={horizontalView}
              staticHeader={horizontalView}
              calendarStyle={styles.calendar}
              style={{
                backgroundColor: "#BDBDBD",
                paddingTop: 16,
                alignSelf: "center",
              }}
            />
          )}
        </ScrollView>
      </View>
      <View className="w-full h-[14%] bg-white  justify-center">
        <View className="px-[45px] pb-[26px]">
          <CustomButton
            title="CHOISIR PASSAGES"
            rightIcon={images.icon_rightarrow}
            onPress={() => {
              handleButton();
            }}
          />
        </View>
      </View>
      <DateTimePickerModal
        isVisible={isSelectTimeModal}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </Container>
  );
};

function renderCustomHeader(
  setSelectedRanges: React.Dispatch<
    React.SetStateAction<Array<{ start: string; end: string | null }>>
  >,
  selectedMonths: string[],
  setSelectedMonths: React.Dispatch<React.SetStateAction<string[]>>,
  setIsSelectTimeModal: React.Dispatch<React.SetStateAction<boolean>>
) {
  return (date: any) => {
    const currentMonth = format(new Date(date), "yyyy-MM");
    const header = format(new Date(date), "MMMM yyyy");
    const [month, year] = header.split(" ");
    const textStyle: TextStyle = {
      fontSize: 22,
      fontWeight: "bold",
      paddingTop: 10,
      paddingBottom: 10,
      color: "black",
      paddingRight: 5,
    };

    const isSelected = selectedMonths.includes(currentMonth);

    const onSelectWholeMonth = useCallback(() => {
      const start = format(startOfMonth(new Date(date)), "yyyy-MM-dd");
      const end = format(endOfMonth(new Date(date)), "yyyy-MM-dd");

      if (isSelected) {
        setSelectedRanges((prevRanges) =>
          prevRanges.filter(
            (range) => range.start !== start && range.end !== end
          )
        );
        setSelectedMonths((prevMonths) =>
          prevMonths.filter((month) => month !== currentMonth)
        );
      } else {
        setSelectedRanges((prevRanges) => [...prevRanges, { start, end }]);
        setSelectedMonths((prevMonths) => [...prevMonths, currentMonth]);
      }
      setIsSelectTimeModal(true);
    }, [isSelected, currentMonth, date, setSelectedRanges, setSelectedMonths]);

    return (
      <View style={styles.header}>
        <Text style={[styles.month, textStyle]}>{`${month}`}</Text>
        <TouchableOpacity onPress={onSelectWholeMonth}>
          <Text
            style={[
              styles.year,
              {
                fontSize: 14,
                color: "#3865E0",
                fontWeight: "600",
              },
            ]}
          >
            Whole Month
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
}

// Styles
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  month: {
    marginLeft: 5,
  },
  year: {
    marginRight: 5,
  },
  calendar: {
    width: 339,
    borderRadius: 15,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 12,
  },
});

export default CalendarScreen;
