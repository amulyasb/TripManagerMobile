import { Stack } from "expo-router";
import { Platform, StatusBar } from "react-native";
import 'react-native-reanimated';



export default function RootLayout() {

  // const statusbarPadding = Platform.OS === 'android' ? StatusBar.currentHeight || 0:0;

  const statusBarColor = Platform.OS === "android" ? '#FFFFFF' : 'dark'

  return (
    <>
    {/* <View className="flex-1" style={{paddingTop: statusbarPadding}}> */}
      
      <StatusBar translucent={false} backgroundColor={statusBarColor} barStyle="dark-content" />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(screens)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" options={{ headerShown: false }} />
      </Stack>
    {/* </View> */}

    </>
  )
}
