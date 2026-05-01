import { colors } from '@/constants/color'
import AntDesign from '@expo/vector-icons/AntDesign'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5'
import { useRouter } from 'expo-router'
import React from 'react'
import { Dimensions, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const isSmallDevice = SCREEN_WIDTH < 375

const Profile = () => {
  const router = useRouter()
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['left', 'right']}>
      {/* Header Section */}
      <View className={`bg-white items-center justify-start border-b border-gray-100 ${isSmallDevice ? 'px-5 pt-6 pb-5' : 'px-6 pt-8 pb-6'}`}>
        <View className="items-center mb-4">
          <View className={`rounded-full bg-blue-100 justify-center items-center border-4 border-white shadow-lg shadow-black/10 ${isSmallDevice ? 'w-28 h-28' : 'w-32 h-32'}`}>
            <FontAwesome5 
              name="user" 
              size={isSmallDevice ? 60 : 70} 
              color={colors.primary[500]} 
            />
          </View>
        </View>
        
        <View className="items-center">
          <Text className={`font-bold text-gray-800 mb-1 ${isSmallDevice ? 'text-xl' : 'text-2xl'}`}>
            Amul
          </Text>
          <Text className={`text-gray-500 font-normal ${isSmallDevice ? 'text-sm' : 'text-base'}`}>
            amul@gmail.com
          </Text>
        </View>
      </View>

      {/* Actions Section */}
      <View className={`mt-6 ${isSmallDevice ? 'mx-3' : 'mx-4'}`}>
        <TouchableOpacity 
          onPress={()=> router.push('/(screens)/editProfile')}
          className={`flex-row items-center bg-white rounded-xl mb-3 shadow-sm shadow-black/10 ${isSmallDevice ? 'p-3' : 'p-4'}`}>
          <View className={`rounded-xl bg-blue-100 justify-center items-center mr-3 ${isSmallDevice ? 'w-10 h-10' : 'w-11 h-11'}`}>
            <FontAwesome5 
              name="edit" 
              size={isSmallDevice ? 18 : 20} 
              color={colors.primary[500]} 
            />
          </View>
          <View className="flex-1">
            <Text className={`font-semibold text-gray-800 mb-0.5 ${isSmallDevice ? 'text-sm' : 'text-base'}`}>
              Edit Profile
            </Text>
            <Text className={`text-gray-500 font-normal ${isSmallDevice ? 'text-xs' : 'text-sm'}`}>
              Update your personal information
            </Text>
          </View> 
          <AntDesign name="right" size={16} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity className={`flex-row items-center bg-white rounded-xl mt-2 shadow-sm shadow-black/10 ${isSmallDevice ? 'p-3' : 'p-4'}`}>
          <View className={`rounded-xl bg-red-100 justify-center items-center mr-3 ${isSmallDevice ? 'w-10 h-10' : 'w-11 h-11'}`}>
            <AntDesign 
              name="logout" 
              size={isSmallDevice ? 18 : 20} 
              color="#EF4444" 
            />
          </View>
          <View className="flex-1">
            <Text className={`font-semibold text-red-500 mb-0.5 ${isSmallDevice ? 'text-sm' : 'text-base'}`}>
              Logout
            </Text>
            <Text className={`text-gray-500 font-normal ${isSmallDevice ? 'text-xs' : 'text-sm'}`}>
              Sign out of your account
            </Text>
          </View>
          <AntDesign name="right" size={16} color="#666" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default Profile