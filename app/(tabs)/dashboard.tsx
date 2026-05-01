import Header from '@/Components/Header';
import TripCard from '@/Components/TripCard';
import { colors } from '@/constants/color';
import { mockTrips } from '@/constants/Trip';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const Dashboard = () => {
    const router = useRouter();
    const PendingTrips = mockTrips.filter(trip => trip.status === 'pending');
    const FinishedTrips = mockTrips.filter(trip => trip.status === 'finished');
    const totalTrips = mockTrips.length;

    return (
        <SafeAreaView className='flex-1' style={{ backgroundColor: colors.main }}>
            <ScrollView
                className='flex-1'
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 24 }}
            >
                {/* Header */}
                <View className='px-5 pt-2 pb-4'>
                    <Header />
                </View>

                {/* Stats Overview Card */}
                <View className='px-5 mb-6'>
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
                        <View className='flex-row items-center justify-between'>
                            {/* Left Section - Total Trips */}
                            <View className='flex-2' style={{ paddingRight: isSmallDevice ? 12 : 16 }}>
                                <Text
                                    className={`font-medium mb-2 ${isSmallDevice ? 'text-xs' : 'text-sm'}`}
                                    style={{ color: '#FFFFFFB3' }}
                                >
                                    Your Travel Summary
                                </Text>
                                <Text
                                    className={`font-bold ${isSmallDevice ? 'text-4xl' : 'text-5xl'}`}
                                    style={{ color: '#FFFFFF', letterSpacing: -1.5, marginBottom: 4 }}
                                >
                                    {totalTrips}
                                </Text>
                                <Text
                                    className={`font-medium ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                                    style={{ color: '#FFFFFFD9' }}
                                >
                                    Total Trip{totalTrips !== 1 ? 's' : ''}
                                </Text>
                            </View>

                            {/* Vertical Divider */}
                            <View
                                style={{
                                    width: 1.5,
                                    alignSelf: 'stretch',
                                    backgroundColor: '#FFFFFF33',
                                    marginHorizontal: isSmallDevice ? 12 : 16,
                                }}
                            />

                            {/* Right Section - Pending & Finished */}
                            <View className='flex-1' style={{ paddingLeft: isSmallDevice ? 8 : 12 }}>
                                {/* Pending Trips */}
                                <View className='mb-5'>
                                    <View className='flex-row items-center justify-between' style={{ marginBottom: 8 }}>
                                        <View
                                            className={isSmallDevice ? 'w-9 h-9' : 'w-10 h-10'}
                                            style={{
                                                backgroundColor: '#FFFFFF26',
                                                borderWidth: 1.5,
                                                borderColor: '#FFFFFF40',
                                                borderRadius: 10,
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                marginRight: 10,
                                            }}
                                        >
                                            <Ionicons
                                                name="time-outline"
                                                size={isSmallDevice ? 18 : 20}
                                                color="#FFFFFF"
                                            />
                                        </View>
                                        <Text
                                            className={`font-bold ${isSmallDevice ? 'text-2xl' : 'text-3xl'}`}
                                            style={{ color: '#FFFFFF', letterSpacing: -1 }}
                                        >
                                            {PendingTrips.length}
                                        </Text>
                                        <Text
                                            className={isSmallDevice ? 'text-xs' : 'text-sm'}
                                            style={{ color: '#FFFFFFCC' }}
                                        >
                                            Pending
                                        </Text>
                                    </View>

                                </View>

                                {/* Finished Trips */}
                                <View>
                                    <View className='flex-row items-center justify-between' style={{ marginBottom: 8 }}>
                                        <View
                                            className={isSmallDevice ? 'w-9 h-9' : 'w-10 h-10'}
                                            style={{
                                                backgroundColor: '#FFFFFF26',
                                                borderWidth: 1.5,
                                                borderColor: '#FFFFFF40',
                                                borderRadius: 10,
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                marginRight: 10,
                                            }}
                                        >
                                            <Ionicons
                                                name="checkmark-done"
                                                size={isSmallDevice ? 18 : 20}
                                                color="#FFFFFF"
                                            />
                                        </View>
                                        <Text
                                            className={`font-bold ${isSmallDevice ? 'text-2xl' : 'text-3xl'}`}
                                            style={{ color: '#FFFFFF', letterSpacing: -1 }}
                                        >
                                            {FinishedTrips.length}
                                        </Text>
                                        <Text
                                            className={isSmallDevice ? 'text-xs' : 'text-sm'}
                                            style={{ color: '#FFFFFFCC' }}
                                        >
                                            Finished
                                        </Text>
                                    </View>

                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View className='px-5 mb-6'>
                    <Text
                        className={`font-bold mb-4 ${isSmallDevice ? 'text-lg' : 'text-xl'}`}
                        style={{ color: colors.text.primary }}
                    >
                        Quick Actions
                    </Text>
                    <View className={`flex-row ${isSmallDevice ? 'gap-3' : 'gap-4'}`}>
                        <TouchableOpacity
                            className='flex-1 rounded-2xl overflow-hidden'
                            style={{ backgroundColor: colors.background.light }}
                            onPress={() => router.push("/(screens)/allTrip")}
                            activeOpacity={0.7}
                        >
                            <View className={isSmallDevice ? 'p-4' : 'p-5'}>
                                <View
                                    className='w-12 h-12 rounded-2xl items-center justify-center mb-3'
                                    style={{ backgroundColor: colors.primary[500] + '15' }}
                                >
                                    <FontAwesome name="map-marker" size={22} color={colors.primary[500]} />
                                </View>
                                <Text
                                    className={`font-bold mb-1 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                                    style={{ color: colors.text.primary }}
                                >
                                    All Trips
                                </Text>
                                <Text
                                    className={isSmallDevice ? 'text-xs' : 'text-sm'}
                                    style={{ color: colors.text.muted }}
                                >
                                    View all your trips
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className='flex-1 rounded-2xl overflow-hidden'
                            style={{
                                backgroundColor: colors.primary[500],
                                ...Platform.select({
                                    ios: {
                                        shadowColor: colors.primary[500],
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.3,
                                        shadowRadius: 8,
                                    },
                                    android: {
                                        elevation: 6,
                                    },
                                }),
                            }}
                            onPress={() => router.push("/(screens)/addTrip")}
                            activeOpacity={0.8}
                        >
                            <View className={isSmallDevice ? 'p-4' : 'p-5'}>
                                <View
                                    className='w-12 h-12 rounded-2xl items-center justify-center mb-3'
                                    style={{ backgroundColor: '#FFFFFF33' }}
                                >
                                    <Ionicons name="add-circle-outline" size={26} color="#FFFFFF" />
                                </View>
                                <Text
                                    className={`font-bold mb-1 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                                    style={{ color: '#FFFFFF' }}
                                >
                                    New Trip
                                </Text>
                                <Text
                                    className={isSmallDevice ? 'text-xs' : 'text-sm'}
                                    style={{ color: '#FFFFFFCC' }}
                                >
                                    Plan your journey
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Pending Trips Section */}
                <View className='px-5'>
                    <View className='flex-row items-center justify-between mb-4'>
                        <View>
                            <Text
                                className={`font-bold ${isSmallDevice ? 'text-lg' : 'text-xl'}`}
                                style={{ color: colors.text.primary }}
                            >
                                Pending Trips
                            </Text>
                            <Text
                                className='text-xs mt-0.5'
                                style={{ color: colors.text.muted }}
                            >
                                Upcoming adventures
                            </Text>
                        </View>
                        <View
                            className='px-3 py-1.5 rounded-full'
                            style={{ backgroundColor: colors.warning + '20' }}
                        >
                            <Text
                                className='text-xs font-bold'
                                style={{ color: colors.warning }}
                            >
                                {PendingTrips.length}
                            </Text>
                        </View>
                    </View>

                    {PendingTrips.length > 0 ? (
                        <View style={{ gap: 12 }}>
                            {PendingTrips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onPress={() => router.push({
                                            pathname: "/(screens)/tripDetail",
                                            params: { id: trip.id }
                                        })}
                                    showStatus={true}
                                />
                            ))}
                        </View>
                    ) : (
                        <View
                            className={`rounded-3xl items-center justify-center ${isSmallDevice ? 'py-10' : 'py-12'}`}
                            style={{ backgroundColor: colors.background.light }}
                        >
                            <View
                                className='w-20 h-20 rounded-full items-center justify-center mb-4'
                                style={{ backgroundColor: colors.neutral[100] }}
                            >
                                <Ionicons name="calendar-outline" size={36} color={colors.text.muted} />
                            </View>
                            <Text
                                className={`font-bold mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}
                                style={{ color: colors.text.secondary }}
                            >
                                No pending trips
                            </Text>
                            <Text
                                className='text-sm'
                                style={{ color: colors.text.muted }}
                            >
                                Start planning your next adventure
                            </Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Dashboard;