import { colors } from '@/constants/color';
import { getStatusColor, getStatusIcon } from '@/constants/status';
import { mockTrips } from '@/constants/Trip';
import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    Modal,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

export default function TripDetailScreen() {
    const {id} = useLocalSearchParams();
    const router = useRouter();
    const trip = mockTrips.find(t => t.id === id);
    const [showMenu, setShowMenu] = useState(false);

    useEffect(()=>console.log(id))

    if (!trip) {
        return (
            <View className='flex-1 justify-center items-center' style={{ backgroundColor: colors.main }}>
                <Text className='text-white text-lg'>Trip not found</Text>
            </View>
        );
    }

const handleEditTrip = () => {
    setShowMenu(false);
    router.push({
        pathname: '/(screens)/editTrip',
        params: { id }
    });
};

    const handleDeleteTrip = () => {
        setShowMenu(false);
        // delete functionality 
        console.log('Delete trip:', id);
    };
    
    return (
        <View className='flex-1'>
            <ScrollView
                className="flex-1"
                style={{ backgroundColor: colors.main }}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Section */}
                <View
                    className={isSmallDevice ? 'px-5 pt-4 pb-6' : 'px-6 pt-6 pb-8'}
                    style={{ backgroundColor: colors.main }}
                >
                    <View
                        className={`${isSmallDevice ? 'px-5 pt-4 pb-6' : 'px-6 pt-6 pb-8'} border-gray-800 rounded-xl`}
                        style={{ backgroundColor: colors.background.light }}
                    >
                        <View className="flex-row items-center justify-between mb-6">
                            <View className="flex-row items-center gap-2">
                                <Ionicons
                                    name={getStatusIcon(trip.status)}
                                    size={18}
                                    color={getStatusColor(trip.status)}
                                />
                                <Text
                                    className={`font-medium ${isSmallDevice ? 'text-xs' : 'text-sm'}`}
                                    style={{ color: getStatusColor(trip.status) }}
                                >
                                    {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                                </Text>
                            </View>
                            <TouchableOpacity 
                                activeOpacity={0.6}
                                onPress={() => setShowMenu(true)}
                            >
                                <Ionicons name="ellipsis-horizontal" size={24} color={colors.text.secondary} />
                            </TouchableOpacity>
                        </View>

                        <Text
                            className={`font-bold mb-2 ${isSmallDevice ? 'text-2xl' : 'text-3xl'}`}
                            style={{ color: colors.text.primary, letterSpacing: -0.5 }}
                        >
                            {trip.name}
                        </Text>

                        <Text
                            className={isSmallDevice ? 'text-sm mb-6' : 'text-base mb-8'}
                            style={{ color: colors.text.secondary, lineHeight: 22 }}
                        >
                            {trip.description}
                        </Text>

                        {/* Trip Meta Info */}
                        <View className={`flex-row items-center justify-between ${isSmallDevice ? 'gap-4' : 'gap-6'}`}>
                            <View className="flex-row items-center gap-2">
                                <View
                                    className="w-10 h-10 rounded-full items-center justify-center"
                                    style={{ backgroundColor: colors.primary[500] + '15' }}
                                >
                                    <Ionicons name="location" size={18} color={colors.primary[500]} />
                                </View>
                                <View>
                                    <Text
                                        className={isSmallDevice ? 'text-[10px]' : 'text-xs'}
                                        style={{ color: colors.text.muted, marginBottom: 2 }}
                                    >
                                        DESTINATION
                                    </Text>
                                    <Text
                                        className={`font-semibold ${isSmallDevice ? 'text-xs' : 'text-sm'}`}
                                        style={{ color: colors.text.primary }}
                                    >
                                        {trip.destination.split(',')[0]}
                                    </Text>
                                </View>
                            </View>

                            <View
                                className="w-px h-8"
                                style={{ backgroundColor: colors.border.light }}
                            />

                            <View className="flex-row items-center gap-2">
                                <View
                                    className="w-10 h-10 rounded-full items-center justify-center"
                                    style={{ backgroundColor: colors.primary[500] + '15' }}
                                >
                                    <Ionicons name="calendar" size={18} color={colors.primary[500]} />
                                </View>
                                <View>
                                    <Text
                                        className={isSmallDevice ? 'text-[10px]' : 'text-xs'}
                                        style={{ color: colors.text.muted, marginBottom: 2 }}
                                    >
                                        DATES
                                    </Text>
                                    <Text
                                        className={`font-semibold ${isSmallDevice ? 'text-xs' : 'text-sm'}`}
                                        style={{ color: colors.text.primary }}
                                    >
                                        Jul 15-22
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Summary Card */}
                <View className={isSmallDevice ? 'px-5 pb-5' : 'px-6 pb-6'}>
                    <View
                        className={`rounded-3xl overflow-hidden ${isSmallDevice ? 'p-5' : 'p-6'}`}
                        style={{
                            backgroundColor: colors.primary[500],
                            ...Platform.select({
                                ios: {
                                    shadowColor: colors.primary[500],
                                    shadowOffset: { width: 0, height: 8 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 16,
                                },
                                android: {
                                    elevation: 8,
                                },
                            }),
                        }}
                    >
                        <View className="flex-row items-center justify-between mb-1">
                            <Text
                                className={`font-medium ${isSmallDevice ? 'text-xs' : 'text-sm'}`}
                                style={{ color: '#FFFFFFB3' }}
                            >
                                Total Expenses
                            </Text>
                            <Ionicons name="trending-up" size={18} color="#FFFFFFB3" />
                        </View>
                        <Text
                            className={`font-bold ${isSmallDevice ? 'text-3xl' : 'text-4xl'}`}
                            style={{ color: '#FFFFFF', letterSpacing: -1 }}
                        >
                            ${trip.budget.toLocaleString()}
                        </Text>
                        <Text
                            className={isSmallDevice ? 'text-xs mt-1' : 'text-sm mt-1'}
                            style={{ color: '#FFFFFF99' }}
                        >
                            {trip.items.length} items packed
                        </Text>
                    </View>
                </View>

                {/* Items List */}
                <View className={isSmallDevice ? 'px-5 pb-8' : 'px-6 pb-10'}>
                    <View className="flex-row items-center justify-between mb-4">
                        <Text
                            className={`font-bold ${isSmallDevice ? 'text-lg' : 'text-xl'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Packing List
                        </Text>
                        {/* <TouchableOpacity
                            className="w-11 h-11 rounded-full items-center justify-center"
                            style={{ backgroundColor: colors.primary[500] }}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="add" size={24} color="#FFFFFF" />
                        </TouchableOpacity> */}
                    </View>

                    <View className={isSmallDevice ? 'gap-3' : 'gap-3'}>
                        {trip.items.map((item) => (
                            <View   
                                key={item.id}
                                className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'p-4' : 'p-5'}`}
                                style={{ backgroundColor: colors.background.light }}
                            >
                                <View
                                    className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
                                    style={{ backgroundColor: colors.neutral[100] }}
                                >
                                    <Ionicons name="cube-outline" size={20} color={colors.text.secondary} />
                                </View>

                                <View className="flex-1 mr-3">
                                    <Text
                                        className={`font-semibold mb-1 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                                        style={{ color: colors.text.primary }}
                                    >
                                        {item.name}
                                    </Text>
                                    <Text
                                        className={isSmallDevice ? 'text-xs' : 'text-sm'}
                                        style={{ color: colors.text.muted }}
                                    >
                                        {item.quantity}
                                    </Text>
                                </View>

                                <View className="items-end">
                                    <View className="flex-row gap-2">
                                        <TouchableOpacity
                                            className="w-8 h-8 rounded-lg items-center justify-center"
                                            style={{ backgroundColor: colors.neutral[100] }}
                                            activeOpacity={0.6}
                                        >
                                            <MaterialIcons name="edit" size={16} color={colors.text.secondary} />
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            className="w-8 h-8 rounded-lg items-center justify-center"
                                            style={{ backgroundColor: colors.error + '15' }}
                                            activeOpacity={0.6}
                                        >
                                            <MaterialIcons name="delete-outline" size={16} color={colors.error} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Menu Modal */}
            <Modal
                visible={showMenu}
                transparent
                animationType="fade"
                onRequestClose={() => setShowMenu(false)}
            >
                <TouchableOpacity 
                    className="flex-1 justify-end"
                    style={{ backgroundColor: '#00000099' }}
                    activeOpacity={1}
                    onPress={() => setShowMenu(false)}
                >
                    <View 
                        className="m-4 mb-8 rounded-3xl overflow-hidden"
                        style={{ 
                            backgroundColor: colors.background.light,
                            ...Platform.select({
                                ios: {
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: -4 },
                                    shadowOpacity: 0.15,
                                    shadowRadius: 12,
                                },
                                android: {
                                    elevation: 8,
                                },
                            }),
                        }}
                        onStartShouldSetResponder={() => true}
                    >
                        {/* Header */}
                        <View 
                            className="px-5 pt-5 pb-3 flex-row items-center justify-between"
                            style={{ borderBottomWidth: 1, borderBottomColor: colors.border.light }}
                        >
                            <View>
                                <Text 
                                    className="text-lg font-bold mb-1"
                                    style={{ color: colors.text.primary }}
                                >
                                    Trip Options
                                </Text>
                                <Text 
                                    className="text-sm"
                                    style={{ color: colors.text.muted }}
                                >
                                    Manage your trip settings
                                </Text>
                            </View>
                            <View>
                                <TouchableOpacity>
                                    {trip.status === "finished" &&(
                                    <FontAwesome5 name="check-circle" size={22} color={colors.primary[500]} />
                                    )}
                                    {trip.status === "pending" &&(
                                    <FontAwesome5 name="check-circle" size={22} color={colors.border.medium} />
                                    )}
                                </TouchableOpacity>
                            </View>

                        </View>

                        {/* Menu Items */}
                        <View className="p-2">
                            <TouchableOpacity
                                className="flex-row items-center p-4 rounded-2xl mb-2"
                                style={{ backgroundColor: colors.neutral[100] }}
                                activeOpacity={0.7}
                                onPress={handleEditTrip}
                            >
                                <View 
                                    className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                                    style={{ backgroundColor: colors.primary[500] }}
                                >
                                    <MaterialIcons name="edit" size={22} color="#FFFFFF" />
                                </View>
                                <View className="flex-1">
                                    <Text 
                                        className="text-base font-semibold mb-0.5"
                                        style={{ color: colors.text.primary }}
                                    >
                                        Edit Trip
                                    </Text>
                                    <Text 
                                        className="text-sm"
                                        style={{ color: colors.text.muted }}
                                    >
                                        Modify trip details
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={colors.text.muted} />
                            </TouchableOpacity>



                            <TouchableOpacity
                                className="flex-row items-center p-4 rounded-2xl"
                                style={{ backgroundColor: colors.error + '10' }}
                                activeOpacity={0.7}
                                onPress={handleDeleteTrip}
                            >
                                <View 
                                    className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                                    style={{ backgroundColor: colors.error }}
                                >
                                    <MaterialIcons name="delete-outline" size={22} color="#FFFFFF" />
                                </View>
                                <View className="flex-1">
                                    <Text 
                                        className="text-base font-semibold mb-0.5"
                                        style={{ color: colors.error }}
                                    >
                                        Delete Trip
                                    </Text>
                                    <Text 
                                        className="text-sm"
                                        style={{ color: colors.text.muted }}
                                    >
                                        Remove permanently
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={colors.error} />
                            </TouchableOpacity>
                        </View>

                        {/* Cancel Button */}
                        <View className="p-4 pt-2">
                            <TouchableOpacity
                                className="rounded-2xl py-4 items-center"
                                style={{ backgroundColor: colors.neutral[100] }}
                                activeOpacity={0.7}
                                onPress={() => setShowMenu(false)}
                            >
                                <Text 
                                    className="text-base font-semibold"
                                    style={{ color: colors.text.secondary }}
                                >
                                    Cancel
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}