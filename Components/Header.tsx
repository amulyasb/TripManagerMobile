import { colors } from '@/constants/color';
import AntDesign from '@expo/vector-icons/AntDesign';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';


const Header = () => {
    return (
        <View className='flex-row items-center justify-between'>
            <View>
                <Text className='text-3xl text-gray-400 py-1 font-normal'>Welcome back,</Text>
                <Text className='text-3xl font-bold py-1'>Amul</Text>
            </View>
            <TouchableOpacity className='flex-row items-center px-2 py-2 rounded-lg' style={{backgroundColor: colors.primary[500]}}>
                <AntDesign name="logout" size={20} color="white" />
            </TouchableOpacity>
        </View>
    )
}

export default Header

