import Button from '@/Components/Button';
import { colors } from '@/constants/color';
import { TripItem } from '@/constants/Trip';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const AddNewTrip = () => {
  const insets = useSafeAreaInsets();
  const [tripName, setTripName] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [date, setDate] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [itemName, setItemName] = useState<string>('');
  const [itemQuantity, setItemQuantity] = useState<string>('1');
  const [items, setItems] = useState<TripItem[]>([]);

  const toggleDatePicker = () => {
    setShowDatePicker(!showDatePicker)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (event.type === 'set' && selectedDate) {
      setSelectedDate(selectedDate);
      const formattedDate = formatDate(selectedDate);
      setDate(formattedDate);
    } else if (event.type === 'dismissed') {
      setShowDatePicker(false);
    }
  }

  const confirmIOSDate = () => {
    const formattedDate = formatDate(selectedDate);
    setDate(formattedDate);
    setShowDatePicker(false);
  }

  useEffect(()=>{
    console.log("date select:", date)
  }, [date])

  const handleAddItem = () => {
    if (!itemName.trim()) {
      Alert.alert('Error', 'Please enter an item name');
      return;
    }

    const newItem: TripItem = {
      id: Date.now().toString(),
      name: itemName.trim(),
      quantity: parseInt(itemQuantity) || 1,
    };

    setItems([...items, newItem]);
    setItemName('');
    setItemQuantity('1');
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, increment: boolean) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const newQuantity = increment ? item.quantity + 1 : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const handleSaveTrip = () => {
    if (!tripName.trim()) {
      Alert.alert('Error', 'Please enter a trip name');
      return;
    }
    if (!budget.trim()) {
      Alert.alert('Error', 'Please enter a budget amount');
      return;
    }
    if (items.length === 0) {
      Alert.alert('Error', 'Please add at least one item');
      return;
    }

    Alert.alert('Success', 'Trip saved successfully!', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.main }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingTop: 16,
            paddingBottom: 32
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Trip Details Card */}
          <View
            className={`mx-5 rounded-3xl mb-4 ${isSmallDevice ? 'p-5' : 'p-6'}`}
            style={{ backgroundColor: colors.background.light }}
          >
            <Text
              className={`font-bold mb-5 ${isSmallDevice ? 'text-xl' : 'text-2xl'}`}
              style={{ color: colors.text.primary }}
            >
              Trip Details
            </Text>

            {/* Trip Name */}
            <View className="mb-4">
              <Text
                className="text-xs font-semibold mb-2"
                style={{ color: colors.text.muted, textTransform: 'uppercase', letterSpacing: 0.5 }}
              >
                Trip Name
              </Text>
              <TextInput
                className={`rounded-2xl ${isSmallDevice ? 'px-4 py-3.5' : 'px-5 py-4'}`}
                style={{
                  color: colors.text.primary,
                  backgroundColor: colors.neutral[50],
                  fontSize: isSmallDevice ? 15 : 16,
                  fontWeight: '500'
                }}
                placeholder="e.g., Summer Beach Getaway"
                placeholderTextColor={colors.text.muted}
                value={tripName}
                onChangeText={setTripName}
              />
            </View>

            {/* Budget & Date Row */}
            <View className={`flex-row justify-between ${isSmallDevice ? 'gap-3' : 'gap-4'}`}>
              <View className="flex-1" style={{ minWidth: 0, maxWidth: '48%' }}>
                <Text
                  className="text-xs font-semibold mb-2"
                  style={{ color: colors.text.muted, textTransform: 'uppercase', letterSpacing: 0.5 }}
                >
                  Budget
                </Text>
                <View
                  className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'px-4 py-3.5' : 'px-5 py-4'}`}
                  style={{ backgroundColor: colors.neutral[50] }}
                >
                  <Text
                    className={`font-bold mr-2 ${isSmallDevice ? 'text-base' : 'text-lg'}`}
                    style={{ color: colors.text.secondary }}
                  >
                    $
                  </Text>
                  <View className="flex-1" style={{ minWidth: 0 }}>
                    <TextInput
                      style={{
                        color: colors.text.primary,
                        fontSize: isSmallDevice ? 15 : 16,
                        fontWeight: '500',
                        padding: 0,
                        minWidth: 0,
                        width: '100%',
                      }}
                      placeholder="0"
                      placeholderTextColor={colors.text.muted}
                      value={budget}
                      onChangeText={setBudget}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </View>

              <View className="flex-1" style={{ minWidth: 0, maxWidth: '48%' }}>
                <Text
                  className="text-xs font-semibold mb-2"
                  style={{ color: colors.text.muted, textTransform: 'uppercase', letterSpacing: 0.5 }}
                >
                  Start Date
                </Text>
                <TouchableOpacity
                  className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'px-3 py-3.5' : 'px-4 py-4'}`}
                  style={{ backgroundColor: colors.neutral[50] }}
                  activeOpacity={0.7}
                  onPress={toggleDatePicker}
                >
                  <Ionicons name="calendar-outline" size={18} color={colors.primary[500]} style={{ marginRight: 6 }} />
                  <Text
                    className={`font-medium flex-1 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                    style={{ color: date ? colors.text.primary : colors.text.muted }}
                    numberOfLines={1}
                  >
                    {date || 'Select Date'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Packing List Card */}
          <View
            className={`mx-5 rounded-3xl ${isSmallDevice ? 'p-5' : 'p-6'}`}
            style={{ backgroundColor: colors.background.light }}
          >
            <View className="mb-4">
              <Text
                className={`font-bold ${isSmallDevice ? 'text-xl' : 'text-2xl'}`}
                style={{ color: colors.text.primary }}
              >
                Packing List
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.text.muted }}
              >
                {items.length} item{items.length !== 1 ? 's' : ''} added
              </Text>
            </View>

            {/* Add Item Input */}
            <View className="mb-5">
              <View className={`flex-row items-center ${isSmallDevice ? 'gap-2' : 'gap-3'}`}>
                <View className="flex-1">
                  <TextInput
                    className={`rounded-2xl ${isSmallDevice ? 'px-4 py-3.5' : 'px-5 py-4'}`}
                    style={{
                      color: colors.text.primary,
                      backgroundColor: colors.neutral[50],
                      fontSize: isSmallDevice ? 15 : 16,
                      fontWeight: '500'
                    }}
                    placeholder="Add an item..."
                    placeholderTextColor={colors.text.muted}
                    value={itemName}
                    onChangeText={setItemName}
                  />
                </View>
                <View
                  className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}
                  style={{ backgroundColor: colors.neutral[50] }}
                >
                  <Text
                    className="text-xs font-semibold mr-2"
                    style={{ color: colors.text.muted }}
                  >
                    QTY
                  </Text>
                  <TextInput
                    className={`text-center font-bold ${isSmallDevice ? 'w-7' : 'w-8'}`}
                    style={{
                      color: colors.text.primary,
                      fontSize: isSmallDevice ? 15 : 16
                    }}
                    value={itemQuantity}
                    onChangeText={setItemQuantity}
                    keyboardType="numeric"
                  />
                </View>
                <TouchableOpacity
                  className={`rounded-2xl items-center justify-center ${isSmallDevice ? 'w-12 h-12' : 'w-14 h-14'}`}
                  style={{ backgroundColor: colors.primary[500] }}
                  onPress={handleAddItem}
                  activeOpacity={0.8}
                >
                  <Ionicons name="add" size={26} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Items List */}
            {items.length > 0 ? (
              <View className={isSmallDevice ? 'gap-2.5' : 'gap-3'}>
                {items.map((item) => (
                  <View
                    key={item.id}
                    className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'p-3.5' : 'p-4'}`}
                    style={{
                      backgroundColor: colors.neutral[50],
                      borderLeftWidth: 3,
                      borderLeftColor: colors.primary[500]
                    }}
                  >
                    <View
                      className="w-10 h-10 rounded-xl items-center justify-center mr-3"
                      style={{ backgroundColor: colors.primary[500] + '15' }}
                    >
                      <Ionicons name="cube-outline" size={18} color={colors.primary[500]} />
                    </View>

                    <Text
                      className={`flex-1 font-semibold ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                      style={{ color: colors.text.primary }}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>

                    <View className="flex-row items-center gap-2">
                      <TouchableOpacity
                        className="w-8 h-8 rounded-lg items-center justify-center"
                        style={{ backgroundColor: colors.background.light }}
                        onPress={() => handleUpdateQuantity(item.id, false)}
                        activeOpacity={0.7}
                      >
                        <AntDesign name="minus" size={14} color={colors.text.secondary} />
                      </TouchableOpacity>
                      <Text
                        className={`font-bold min-w-6 text-center ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                        style={{ color: colors.text.primary }}
                      >
                        {item.quantity}
                      </Text>
                      <TouchableOpacity
                        className="w-8 h-8 rounded-lg items-center justify-center"
                        style={{ backgroundColor: colors.background.light }}
                        onPress={() => handleUpdateQuantity(item.id, true)}
                        activeOpacity={0.7}
                      >
                        <Ionicons name="add" size={14} color={colors.text.secondary} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        className="w-8 h-8 rounded-lg items-center justify-center ml-1"
                        style={{ backgroundColor: colors.error + '15' }}
                        onPress={() => handleRemoveItem(item.id)}
                        activeOpacity={0.7}
                      >
                        <Ionicons name="trash-outline" size={14} color={colors.error} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <View
                className={`rounded-2xl items-center justify-center ${isSmallDevice ? 'py-10' : 'py-12'}`}
                style={{ backgroundColor: colors.neutral[50] }}
              >
                <View
                  className="w-20 h-20 rounded-full items-center justify-center mb-4"
                  style={{ backgroundColor: colors.neutral[100] }}
                >
                  <Ionicons name="cube-outline" size={36} color={colors.text.muted} />
                </View>
                <Text
                  className={`font-bold ${isSmallDevice ? 'text-base' : 'text-lg'}`}
                  style={{ color: colors.text.secondary }}
                >
                  No items yet
                </Text>
                <Text
                  className="text-sm mt-1"
                  style={{ color: colors.text.muted }}
                >
                  Start adding items to pack
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Bottom Action Button */}
        <View
          className={isSmallDevice ? 'px-5 py-4' : 'px-6 py-5'}
          style={{
            backgroundColor: colors.background.light,
            paddingBottom: insets.bottom + 16,
            borderTopWidth: 1,
            borderTopColor: colors.neutral[100]
          }}
        >
          <Button
            text='Add Trip'
            onPress={handleSaveTrip}
            bgColor={colors.primary[500]}
            textColor={colors.neutral[100]}
            fullWidth={true}
            p={18}
            icon={<Ionicons name="checkmark-circle-outline" size={24} color={colors.neutral[100]} />}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Date Picker Modal for iOS */}
      {Platform.OS === 'ios' && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={showDatePicker}
          onRequestClose={toggleDatePicker}
        >
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000080' }}>
            <View style={{ backgroundColor: colors.background.light, borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
              <View className="flex-row justify-between items-center px-5 py-4 border-b" style={{ borderBottomColor: colors.neutral[100] }}>
                <TouchableOpacity onPress={toggleDatePicker}>
                  <Text style={{ color: colors.primary[500], fontSize: 17, fontWeight: '600' }}>Cancel</Text>
                </TouchableOpacity>
                <Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: '600' }}>Select Date</Text>
                <TouchableOpacity onPress={confirmIOSDate}>
                  <Text style={{ color: colors.primary[500], fontSize: 17, fontWeight: '600' }}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                mode="date"
                display="inline"
                value={selectedDate}
                onChange={handleDateChange}
                textColor={colors.text.primary}
                themeVariant='light'
                style={{
                  alignSelf: "center"
                }}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* Date Picker for Android */}
      {Platform.OS === 'android' && showDatePicker && (
        <DateTimePicker
          mode="date"
          display="default"
          value={selectedDate}
          onChange={handleDateChange}
        />
      )}
    </View>
  );
};

export default AddNewTrip;