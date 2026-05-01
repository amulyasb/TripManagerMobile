import TripCard from "@/Components/TripCard";
import { colors } from "@/constants/color";
import { mockTrips } from "@/constants/Trip";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Dimensions, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

type FilterType = 'all' | 'pending' | 'finished';

const AllTrip = () => {
  const router = useRouter()
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTrips = useMemo(() => {
    if (filter === 'all') {
      return mockTrips;
    }
    return mockTrips.filter(trip => trip.status === filter);
  }, [filter]);

  useEffect(() => {
    console.log(filter);
  }, [filter]);

  return (
    <SafeAreaView style={{ backgroundColor: colors.main }} className={`flex-1 ${isSmallDevice ? 'px-4' : 'px-5'}`} edges={['left', 'right']}>
      {/* Header */}
      <View className={`flex-row space-x-2 py-3 ${isSmallDevice ? 'space-x-1.5' : 'space-x-2'}`} style={{ backgroundColor: colors.main }}>
        <TouchableOpacity 
          onPress={() => setFilter("all")} 
          className={`border-gray-200 rounded-2xl ${isSmallDevice ? 'px-4 py-2.5' : 'px-5 py-3'}`} 
          style={{ backgroundColor: `${filter === 'all' ? colors.primary[500] : 'white'}` }}
        >
          <Text
            className={`font-semibold ${isSmallDevice ? 'text-sm' : 'text-base'}`}
            style={{ color: filter === 'all' ? colors.text.inverted : colors.text.muted }}
          >
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setFilter("pending")} 
          className={`bg-gray-200 rounded-2xl ${isSmallDevice ? 'px-4 py-2.5' : 'px-5 py-3'}`} 
          style={{ backgroundColor: `${filter === 'pending' ? colors.primary[500] : 'white'}` }}
        >
          <Text
            className={`font-semibold ${isSmallDevice ? 'text-sm' : 'text-base'}`}
            style={{ color: filter === 'pending' ? colors.text.inverted : colors.text.muted }}
          >
            Pending
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setFilter("finished")} 
          className={`border-gray-200 rounded-2xl ${isSmallDevice ? 'px-4 py-2.5' : 'px-5 py-3'}`} 
          style={{ backgroundColor: `${filter === 'finished' ? colors.primary[500] : 'white'}` }}
        >
          <Text
            className={`font-semibold ${isSmallDevice ? 'text-sm' : 'text-base'}`}
            style={{ color: filter === 'finished' ? colors.text.inverted : colors.text.muted }}
          >
            Finished
          </Text>
        </TouchableOpacity>
      </View>

      {/* trip list */}
      <View className="flex-1">
        <FlatList
          data={filteredTrips}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TripCard
              trip={item}
              onPress={() => router.push({
                pathname: "/(screens)/tripDetail",
                params: { id: item.id }
              })} 
              showStatus={true}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: isSmallDevice ? 10 : 12 }}
        />
      </View>
    </SafeAreaView>
  )
}

export default AllTrip;