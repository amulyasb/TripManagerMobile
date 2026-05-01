import { colors } from "@/constants/color";
import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import { Dimensions, Platform, Text, TouchableOpacity, View } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

export default function Index() {
  const router = useRouter();
  
  return (
    <View className="flex-1 bg-white">
      {/* logo area */}
      <View className="flex-1 items-center justify-center">
        <LottieView
          source={require('@/assets/animations/LocationLogo.json')}
          autoPlay
          loop
          style={{ 
            height: isSmallDevice ? 200 : 230, 
            width: isSmallDevice ? 220 : 250 
          }}
        />
        <Text className={`font-bold animate-bounce ${isSmallDevice ? 'text-2xl' : 'text-3xl'}`} style={{color:colors.primary[500]}}>
          Trip Manager
        </Text>
      </View>
      
      {/* Footer */}
      <View className={`rounded-t-2xl ${isSmallDevice ? 'px-5 pb-6' : 'px-7 pb-7'}`} style={{backgroundColor: colors.primary[500]}}>
        <Text className={`font-bold text-center text-white mx-5 mt-7 mb-3 ${
          Platform.OS === 'ios' 
            ? isSmallDevice ? 'text-xl' : 'text-2xl'
            : isSmallDevice ? 'text-lg' : 'text-xl'
        }`}>
          Your Personal Trip Manager
        </Text>
        <Text className={`font-medium mb-5 text-center text-white ${
          isSmallDevice ? 'text-sm' : 'text-md'
        }`}>
          Pack smart, spend wise, and enjoy every trip hassle-free
        </Text>
        <TouchableOpacity 
          className={`rounded-xl w-full bg-white my-5 ${
            isSmallDevice ? 'p-6' : 'p-8'
          }`}  
          onPress={() => router.push("/(auth)/login")}
        >
          <Text className={`font-bold text-center ${
            isSmallDevice ? 'text-2xl' : 'text-3xl'
          }`} style={{color: colors.primary[500]}}>
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}