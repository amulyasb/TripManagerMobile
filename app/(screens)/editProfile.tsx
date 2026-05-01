import Button from "@/Components/Button";
import { colors } from "@/constants/color";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Platform, Text, TextInput, View } from "react-native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const EditProfile = () => {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1" edges={["left","right"]} style={{backgroundColor: colors.main}}>
            <KeyboardAwareScrollView
                className="flex-1"
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: Platform.OS === 'ios' ? 100 : 10,
                    paddingTop: Platform.OS === 'ios' ? 25: 10
                }} enableOnAndroid={true}
                extraScrollHeight={10}
                keyboardShouldPersistTaps="handled"
                enableAutomaticScroll={false}
                showsVerticalScrollIndicator={false}
            >
                <View className={`flex-1 ${isSmallDevice ? 'px-5' : 'px-6'}`} style={{ marginTop: Platform.OS === 'android' ? 30 : 0 }}>
                    {/* Form Section */}
                    <View className={`space-y-6 pb-8 ${isSmallDevice ? 'space-y-5' : 'space-y-6'}`}>
                        {/* Username Field */}
                        <View>
                            <Text className={`font-medium text-gray-700 mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}>
                                Username
                            </Text>
                            <TextInput
                                placeholder="Enter your username"
                                className={`w-full rounded-xl bg-white border border-gray-300 text-gray-900 ${isSmallDevice ? 'p-3.5 text-sm' : 'p-4 text-base'}`}
                                placeholderTextColor="#9ca3af"
                                style={{ backgroundColor: '#ffffff' }}
                            />
                        </View>

                        {/* Email Field */}
                        <View>
                            <Text className={`font-medium text-gray-700 mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}>
                                Email
                            </Text>
                            <TextInput
                                placeholder="Enter your email address"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                className={`w-full rounded-xl bg-white border border-gray-300 text-gray-900 ${isSmallDevice ? 'p-3.5 text-sm' : 'p-4 text-base'}`}
                                placeholderTextColor="#9ca3af"
                                style={{ backgroundColor: '#ffffff' }}
                            />
                        </View>

                        {/* Password Section */}
                        <View className={`pt-4 border-t border-gray-100 ${isSmallDevice ? 'pt-3' : 'pt-4'}`}>
                            <View className={`space-y-4 ${isSmallDevice ? 'space-y-3' : 'space-y-4'}`}>
                                <View>
                                    <Text className={`font-medium text-gray-700 mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}>
                                        Current Password
                                    </Text>
                                    <TextInput
                                        placeholder="Enter current password"
                                        secureTextEntry
                                        className={`w-full rounded-xl bg-white border border-gray-300 text-gray-900 ${isSmallDevice ? 'p-3.5 text-sm' : 'p-4 text-base'}`}
                                        placeholderTextColor="#9ca3af"
                                        textContentType="none"
                                        autoComplete="off"
                                        autoCorrect={false}
                                        spellCheck={false}
                                        autoCapitalize="none"
                                        importantForAutofill="no"
                                        style={{ backgroundColor: '#ffffff' }}
                                    />
                                </View>

                                <View>
                                    <Text className={`font-medium text-gray-700 mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}>
                                        New Password
                                    </Text>
                                    <TextInput
                                        placeholder="Enter new password"
                                        secureTextEntry
                                        className={`w-full rounded-xl bg-white border border-gray-300 text-gray-900 ${isSmallDevice ? 'p-3.5 text-sm' : 'p-4 text-base'}`}
                                        placeholderTextColor="#9ca3af"
                                        textContentType="none"
                                        autoComplete="off"
                                        autoCorrect={false}
                                        spellCheck={false}
                                        autoCapitalize="none"
                                        importantForAutofill="no"
                                        style={{ backgroundColor: '#ffffff' }}
                                    />
                                </View>

                                <View>
                                    <Text className={`font-medium text-gray-700 mb-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}>
                                        Confirm New Password
                                    </Text>
                                    <TextInput
                                        placeholder="Confirm new password"
                                        secureTextEntry
                                        className={`w-full rounded-xl bg-white border border-gray-300 text-gray-900 ${isSmallDevice ? 'p-3.5 text-sm' : 'p-4 text-base'}`}
                                        placeholderTextColor="#9ca3af"
                                        textContentType="none"
                                        autoComplete="off"
                                        autoCorrect={false}
                                        spellCheck={false}
                                        autoCapitalize="none"
                                        importantForAutofill="no"
                                        style={{ backgroundColor: '#ffffff' }}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </KeyboardAwareScrollView>

            {/* footer */}
            <View
                className={`${isSmallDevice ? 'px-5 pt-4 pb-4' : 'px-6 pt-6 pb-5'}`}
                style={{ backgroundColor: colors.background.light }}
            >
                <Button
                    text="Save Changes"
                    onPress={()=>router.back()}
                    bgColor={colors.primary[500]}
                    textColor="#FFFFFF"
                    fullWidth={true}
                    fontWeight="600"
                    fontSize={16}
                    p={16}
                />
                <Button
                    text="Cancel"
                    onPress={()=>router.back()}
                    bgColor="transparent"
                    textColor={colors.text.secondary}
                    fullWidth={true}
                    fontWeight="500"
                    fontSize={16}
                    p={16}
                    m={12}
                />
            </View>
        </SafeAreaView>
    );
};

export default EditProfile;