import Button from '@/Components/Button';
import { colors } from '@/constants/color';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const NotFoundScreen = () => {
    const router = useRouter();

    return (
        <View className={`flex-1 justify-center items-center bg-white ${isSmallDevice ? 'p-4' : 'p-5'}`}>
            <View className={`mb-2.5 ${isSmallDevice ? 'w-60 h-60' : 'w-72 h-72'}`}>
                <LottieView
                    source={require('@/assets/animations/404-not-found.json')}
                    autoPlay
                    loop
                    style={styles.animation}
                />
            </View>

            <Text className={`font-bold text-gray-800 mb-3 text-center ${
                isSmallDevice ? 'text-xl' : 'text-2xl'
            }`}>
                Page Not Found
            </Text>

            <Text className={`text-gray-600 text-center mb-8 leading-5 ${
                isSmallDevice ? 'text-sm px-4' : 'text-base px-5'
            }`}>
                Sorry, the page you are looking for doesn&apos;t exist or has been moved.
            </Text>

            <Button
                text='Go Back'
                onPress={() => router.back()}
                bgColor={colors.primary[500]}
                textColor={colors.neutral[100]}
                fullWidth={true}
                p={isSmallDevice ? 16 : 18}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        padding: 20,
    },
    animationContainer: {
        width: 300,
        height: 300,
        marginBottom: 10,
    },
    animation: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#2d3436',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#636e72',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    button: {
        backgroundColor: '#6c5ce7',
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 30,
        marginBottom: 20,
        width: '85%',
        alignItems: 'center',
        shadowColor: '#6c5ce7',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    linkText: {
        color: '#6c5ce7',
        fontSize: 15,
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
});

export default NotFoundScreen;