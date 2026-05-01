import { colors } from "@/constants/color";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Stack, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";



export default function ScreenLayout() {

    const router = useRouter();


    return (
        <>
            <Stack
                screenOptions={{
                    // headerBackTitle: "Back",
                }}
            >
                <Stack.Screen name="editProfile"
                    options={{
                        title: "Edit Profile",
                        headerTintColor: colors.primary[500],
                        headerShown: true,
                        headerTitleAlign: 'center',
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 22,
                        },
                        // headerBackTitle: "Back",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={{ marginLeft: 16 }}
                            >
                                <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                            </TouchableOpacity>
                        ),

                    }} />

                <Stack.Screen name="addTrip"
                    options={{
                        title: "Add Trip",
                        headerTintColor: colors.primary[500],
                        headerShown: true,
                        headerTitleAlign: 'center',
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 22,
                        },
                        // headerBackTitle: "Back",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={{ marginLeft: 16 }}
                            >
                                <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                            </TouchableOpacity>
                        ),

                    }} />

                <Stack.Screen name="allTrip"
                    options={{
                        title: "All Trips",
                        headerTintColor: colors.primary[500],
                        headerShown: true,
                        headerTitleAlign: 'center',
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 22,
                        },
                        // headerBackTitle: "Back",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={{ marginLeft: 16 }}
                            >
                                <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                            </TouchableOpacity>
                        ),

                    }} />


                <Stack.Screen name="tripDetail"
                    options={{
                        title: "Trip Detail",
                        headerTintColor: colors.primary[500],
                        headerShown: true,
                        headerTitleAlign: 'center',
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 22,
                        },
                        // headerBackTitle: "Back",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={{ marginLeft: 16 }}
                            >
                                <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                            </TouchableOpacity>
                        ),

                    }} />
                <Stack.Screen name="editTrip"
                    options={{
                        title: "Edit Trip",
                        headerTintColor: colors.primary[500],
                        headerShown: true,
                        headerTitleAlign: 'center',
                        headerTitleStyle: {
                            fontWeight: '700',
                            fontSize: 22,
                        },
                        // headerBackTitle: "Back",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={{ marginLeft: 16 }}
                            >
                                <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                            </TouchableOpacity>
                        ),

                    }} />
            </Stack>

        </>
    )
}