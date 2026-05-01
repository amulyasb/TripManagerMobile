import { colors } from '@/constants/color';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Dimensions, Keyboard, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const Login = () => {
  const router = useRouter();
  const Width = Dimensions.get('window').width;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-white">
        {/* Header with Logo */}
        <View className="items-center pb-8" style={{ 
          paddingTop: Platform.OS === 'ios' ? 78 : 70 
        }}>
          <LottieView
            source={require('@/assets/animations/LocationLogo.json')}
            autoPlay
            loop
            style={{ 
              height: isSmallDevice ? 160 : 180, 
              width: Width * (isSmallDevice ? 0.75 : 0.8) 
            }}
          />
          <Text className={`font-bold tracking-wide mt-4 ${isSmallDevice ? 'text-xl' : 'text-2xl'}`} style={{ color: colors.primary[500] }}>
            Trip Manager
          </Text>
        </View>

        {/* Main Content */}
        <KeyboardAwareScrollView
          enableOnAndroid={true}
          enableAutomaticScroll={true}
          keyboardOpeningTime={0}
          extraScrollHeight={20}
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View className={`flex-1 pt-8 ${isSmallDevice ? 'px-6' : 'px-8'}`} style={{paddingTop: Platform.OS==='ios'? 50: 10}}>
            {/* Welcome Text */}
            <View className="" style={{marginBottom: Platform.OS === 'ios'? 40: 15}}>
              <Text className={`font-semibold text-center mb-2 ${isSmallDevice ? 'text-2xl' : 'text-3xl'}`} style={{color:colors.primary[500]}}>
                Welcome back
              </Text>
              <Text className={`text-center text-gray-500 ${isSmallDevice ? 'text-sm' : 'text-base'}`}>
                Sign in to make your Trip Easier
              </Text>
            </View>

            {/* Form */}
            <View className={`space-y-6 ${isSmallDevice ? 'space-y-5' : 'space-y-6'}`}>
              <View>
                <TextInput
                  placeholder='Email or Username'
                  className={`bg-gray-100 rounded-2xl text-gray-900 border-0 ${
                    isSmallDevice ? 'px-5 py-3.5 text-sm' : 'px-6 py-4 text-base'
                  }`}
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View>
                <TextInput
                  placeholder='Password'
                  className={`bg-gray-100 rounded-2xl text-gray-900 border-0 ${
                    isSmallDevice ? 'px-5 py-3.5 text-sm' : 'px-6 py-4 text-base'
                  }`}
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                />
              </View>

              {/* Forgot Password */}
              <View className="items-end">
                <TouchableOpacity>
                  <Text className={`font-medium ${isSmallDevice ? 'text-xs' : 'text-sm'}`} style={{ color: colors.primary[500] }}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              className={`rounded-2xl mt-8 mb-4 ${
                isSmallDevice ? 'py-3.5' : 'py-4'
              }`}
              style={{ 
                backgroundColor: colors.primary[500],
                shadowColor: colors.primary[500],
              }}
              onPress={() => router.push("/(tabs)/dashboard")}
            >
              <Text className={`font-semibold text-center text-white ${
                isSmallDevice ? 'text-base' : 'text-lg'
              }`}>
                Sign In
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center" style={{marginVertical: Platform.OS === "ios"? 30: 10}}>
              <View className="flex-1 h-px bg-gray-200" />
              <Text className={`text-gray-400 mx-4 ${
                isSmallDevice ? 'text-xs' : 'text-sm'
              }`}>or</Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Register Link */}
            <View className="items-center" style={{paddingBottom: Platform.OS === 'ios'? 40:10}}>
              <Text className={`text-gray-500 ${
                isSmallDevice ? 'text-sm' : 'text-base'
              }`}>
                Don&apos;t have an account?{' '}
                <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                  <Text className="font-semibold" style={{ color: colors.primary[500] }}>
                    Sign up
                  </Text>
                </TouchableOpacity>
              </Text>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
}

export default Login;