import { colors } from '@/constants/color';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Tabs, useRouter } from "expo-router";
import { TouchableOpacity } from 'react-native';



export default function TabsLayout() {
    const router = useRouter()
    return <Tabs
        screenOptions={{
            tabBarStyle: {
                backgroundColor: colors.neutral[50],
            },
        }}>
        <Tabs.Screen
            name="dashboard"
            options={{
                headerShown: false,
                title: "Dashboard",
                headerTintColor: colors.primary[500],
                tabBarIcon: ({ focused }) =>
                    focused ?
                        <Entypo name="home" size={focused ? 26 : 24} color={colors.primary[500]} />
                        :
                        <AntDesign name="home" size={focused ? 26 : 24} color={colors.primary[500]} />
                ,
                tabBarLabelStyle: {
                    fontWeight: 'bold',
                    color: colors.primary[500],
                }
            }}
        />

        {/* <Tabs.Screen
            name="profile"
            options={{
                title: "Profile",
                headerTintColor: colors.primary[500],
                headerShown: true,
                headerTitleAlign: 'left',
                headerTitleStyle: {

                    marginLeft: 16,
                },
                headerLeft: () => (
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={{ marginLeft: 15 }}
                    >
                        <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                    </TouchableOpacity>
                ),
                tabBarIcon: ({ focused }) =>
                    focused ?
                        <FontAwesome5 name="user-alt" size={focused ? 26 : 24} color={colors.primary[500]} />
                        :
                        <FontAwesome5 name="user" size={focused ? 26 : 24} color={colors.primary[500]} />
                ,
                tabBarLabelStyle: {
                    fontWeight: 'bold',
                    color: colors.primary[500],
                }
            }}
        /> */}


        <Tabs.Screen
            name="profile"
            options={{
                title: "Profile",
                headerTintColor: colors.primary[500],
                headerShown: true,
                headerTitleAlign: 'center',
                headerTitleStyle: {
                    fontWeight: '700',
                    fontSize: 18,
                },
                headerLeft: () => (
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={{ marginLeft: 16 }}
                    >
                        <FontAwesome5 name="arrow-left" size={20} color={colors.primary[500]} />
                    </TouchableOpacity>
                ),
                tabBarIcon: ({ focused }) =>
                    focused ?
                        <FontAwesome5 name="user-alt" size={24} color={colors.primary[500]} />
                        :
                        <FontAwesome5 name="user" size={22} color={colors.primary[500]} />
                ,
                tabBarLabelStyle: {
                    fontWeight: '600',
                    fontSize: 12,
                    color: colors.primary[500],
                }
            }}
        />
    </Tabs>;
}




