import { colors } from '@/constants/color';
import { getStatusColor, getStatusIcon } from '@/constants/status';
import { Trip } from '@/constants/Trip';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
  showStatus?: boolean;
}

const TripCard = ({ trip, onPress, showStatus }: TripCardProps) => {
  const totalItems = trip.items.reduce((total, item) => total + item.quantity, 0);
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <TouchableOpacity
      className="rounded-3xl overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        ...Platform.select({
          ios: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
          },
          android: {
            elevation: 3,
          },
        }),
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Status Bar */}
      {showStatus && (
        <View
          className="h-1.5"
          style={{ backgroundColor: getStatusColor(trip.status) }}
        />
      )}

      <View className="p-5">
        {/* Header */}
        <View className="flex-row items-start justify-between mb-4">
          <View className="flex-1 mr-3">
            <Text
              numberOfLines={2}
              className="text-lg font-bold leading-6"
              style={{ color: colors.text.primary, letterSpacing: -0.3 }}
            >
              {trip.name}
            </Text>
          </View>
          
          {showStatus && (
            <View
              className="w-9 h-9 rounded-full items-center justify-center"
              style={{ backgroundColor: getStatusColor(trip.status) + '20' }}
            >
              <Ionicons
                name={getStatusIcon(trip.status)}
                size={18}
                color={getStatusColor(trip.status)}
              />
            </View>
          )}
        </View>

        {/* Stats Row */}
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center gap-2">
            <View
              className="w-8 h-8 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.primary[500] + '15' }}
            >
              <Ionicons name="cash-outline" size={16} color={colors.primary[500]} />
            </View>
            <Text className="text-base font-bold" style={{ color: colors.text.primary }}>
              ${trip.budget.toLocaleString()}
            </Text>
          </View>

          <View className="flex-row items-center gap-1.5">
            <MaterialCommunityIcons
              name="package-variant-closed"
              size={16}
              color={colors.text.muted}
            />
            <Text className="text-sm font-medium" style={{ color: colors.text.muted }}>
              {trip.items.length} item{trip.items.length !== 1 ? 's' : ''}
            </Text>
            <View
              className="w-1 h-1 rounded-full mx-0.5"
              style={{ backgroundColor: colors.neutral[300] }}
            />
            <Text className="text-sm font-medium" style={{ color: colors.text.muted }}>
              {totalItems} qty
            </Text>
          </View>
        </View>

        {/* Date Footer */}
        <View
          className="flex-row items-center pt-4"
          style={{ borderTopWidth: 1, borderTopColor: colors.neutral[100] }}
        >
          <View
            className="w-7 h-7 rounded-lg items-center justify-center mr-2"
            style={{ backgroundColor: colors.neutral[100] }}
          >
            <Feather name="calendar" size={14} color={colors.text.secondary} />
          </View>
          <Text className="text-xs font-medium" style={{ color: colors.text.secondary }}>
            Starts {formatDate(trip.startDate)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TripCard;