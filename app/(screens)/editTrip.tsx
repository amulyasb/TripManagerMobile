import Button from '@/Components/Button';
import { colors } from '@/constants/color';
import { mockTrips } from '@/constants/Trip';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

export default function EditTripScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const trip = mockTrips.find(t => t.id === id);

    const [formData, setFormData] = useState({
        name: trip?.name || '',
        description: trip?.description || '',
        destination: trip?.destination || '',
        budget: trip?.budget.toString() || '',
        status: trip?.status || '',
    });

    // Items state management
    const [items, setItems] = useState(trip?.items || []);
    const [itemName, setItemName] = useState('');
    const [itemQuantity, setItemQuantity] = useState('1');

    const handleSave = () => {
        // Add save logic here
        console.log('Saving trip:', formData);
        console.log('Items:', items);
        router.back();
    };

    const handleCancel = () => {
        router.back();
    };

    // Item management functions
    const handleAddItem = () => {
        if (itemName.trim() === '') return;
        
        const newItem = {
            id: Date.now().toString(),
            name: itemName.trim(),
            quantity: parseInt(itemQuantity) || 1
        };
        
        setItems([...items, newItem]);
        setItemName('');
        setItemQuantity('1');
    };

    const handleRemoveItem = (itemId: string) => {
        setItems(items.filter(item => item.id !== itemId));
    };

    const handleUpdateQuantity = (itemId: string, increment: boolean) => {
        setItems(items.map(item => {
            if (item.id === itemId) {
                const newQuantity = increment ? item.quantity + 1 : Math.max(1, item.quantity - 1);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    if (!trip) {
        return (
            <View className='flex-1 justify-center items-center' style={{ backgroundColor: colors.main }}>
                <Text className='text-white text-lg'>Trip not found</Text>
            </View>
        );
    }

    const statusOptions = [
        { value: 'ongoing', label: 'Pending', icon: 'radio-button-on' },
        { value: 'completed', label: 'Completed', icon: 'checkmark-circle' },
    ];

    return (
        <KeyboardAvoidingView
            className="flex-1"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ backgroundColor: colors.main }}
        >
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
            >
                <View className={isSmallDevice ? 'px-5 pt-2' : 'px-6 pt-4'}>
                    {/* Trip Name */}
                    <View className="mb-6">
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Trip Name
                        </Text>
                        <TextInput
                            className={`rounded-2xl ${isSmallDevice ? 'p-4 text-sm' : 'p-5 text-base'}`}
                            style={{
                                backgroundColor: colors.background.light,
                                color: colors.text.primary,
                            }}
                            placeholder="Enter trip name"
                            placeholderTextColor={colors.text.muted}
                            value={formData.name}
                            onChangeText={(text) => setFormData({ ...formData, name: text })}
                        />
                    </View>

                    {/* Description */}
                    <View className="mb-6">
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Description
                        </Text>
                        <TextInput
                            className={`rounded-2xl ${isSmallDevice ? 'p-4 text-sm' : 'p-5 text-base'}`}
                            style={{
                                backgroundColor: colors.background.light,
                                color: colors.text.primary,
                                minHeight: 100,
                                textAlignVertical: 'top',
                            }}
                            placeholder="Describe your trip"
                            placeholderTextColor={colors.text.muted}
                            value={formData.description}
                            onChangeText={(text) => setFormData({ ...formData, description: text })}
                            multiline
                            numberOfLines={4}
                        />
                    </View>

                    {/* Destination */}
                    <View className="mb-6">
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Destination
                        </Text>
                        <View className="flex-row items-center">
                            <View
                                className="absolute left-4 z-10 w-10 h-10 rounded-full items-center justify-center"
                                style={{ backgroundColor: colors.primary[500] + '15' }}
                            >
                                <Ionicons name="location" size={20} color={colors.primary[500]} />
                            </View>
                            <TextInput
                                className={`rounded-2xl flex-1 ${isSmallDevice ? 'py-4 pl-16 pr-4 text-sm' : 'py-5 pl-16 pr-5 text-base'}`}
                                style={{
                                    backgroundColor: colors.background.light,
                                    color: colors.text.primary,
                                }}
                                placeholder="Where are you going?"
                                placeholderTextColor={colors.text.muted}
                                value={formData.destination}
                                onChangeText={(text) => setFormData({ ...formData, destination: text })}
                            />
                        </View>
                    </View>

                    {/* Budget */}
                    <View className="mb-6">
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Budget
                        </Text>
                        <View className="flex-row items-center">
                            <View
                                className="absolute left-4 z-10"
                            >
                                <Text
                                    className={`font-bold ${isSmallDevice ? 'text-lg' : 'text-xl'}`}
                                    style={{ color: colors.primary[500] }}
                                >
                                    $
                                </Text>
                            </View>
                            <TextInput
                                className={`rounded-2xl flex-1 ${isSmallDevice ? 'py-4 pl-12 pr-4 text-sm' : 'py-5 pl-14 pr-5 text-base'}`}
                                style={{
                                    backgroundColor: colors.background.light,
                                    color: colors.text.primary,
                                }}
                                placeholder="0"
                                placeholderTextColor={colors.text.muted}
                                value={formData.budget}
                                onChangeText={(text) => setFormData({ ...formData, budget: text.replace(/[^0-9]/g, '') })}
                                keyboardType="numeric"
                            />
                        </View>
                    </View>

                    {/* Items Section */}
                    <View className='mb-6'>
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Packing Items
                        </Text>
                        
                        {/* Add Item Input */}
                        <View className="mb-5">
                            <View className={`flex-row items-center ${isSmallDevice ? 'gap-2' : 'gap-3'}`}>
                                <View className="flex-1">
                                    <TextInput
                                        className={`rounded-2xl ${isSmallDevice ? 'px-4 py-3.5' : 'px-5 py-4'}`}
                                        style={{
                                            color: colors.text.primary,
                                            backgroundColor: colors.background.light,
                                            fontSize: isSmallDevice ? 15 : 16,
                                            fontWeight: '500'
                                        }}
                                        placeholder="Add an item..."
                                        placeholderTextColor={colors.text.muted}
                                        value={itemName}
                                        onChangeText={setItemName}
                                        onSubmitEditing={handleAddItem}
                                    />
                                </View>
                                <View
                                    className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}
                                    style={{ backgroundColor: colors.background.light }}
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
                                            backgroundColor: colors.background.light,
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

                    {/* Status */}
                    <View className="mb-6">
                        <Text
                            className={`font-semibold mb-3 ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                            style={{ color: colors.text.primary }}
                        >
                            Status
                        </Text>
                        <View className="gap-3">
                            {statusOptions.map((option) => (
                                <TouchableOpacity
                                    key={option.value}
                                    className={`rounded-2xl flex-row items-center ${isSmallDevice ? 'p-4' : 'p-5'}`}
                                    style={{
                                        backgroundColor: formData.status === option.value
                                            ? colors.primary[500] + '15'
                                            : colors.background.light,
                                        borderWidth: formData.status === option.value ? 2 : 0,
                                        borderColor: colors.primary[500],
                                    }}
                                    activeOpacity={0.7}
                                    onPress={() => setFormData({ ...formData, status: option.value })}
                                >
                                    <View
                                        className="w-12 h-12 rounded-full items-center justify-center mr-4"
                                        style={{
                                            backgroundColor: formData.status === option.value
                                                ? colors.primary[500]
                                                : colors.neutral[100],
                                        }}
                                    >
                                        <Ionicons
                                            name={option.icon as any}
                                            size={22}
                                            color={formData.status === option.value ? '#FFFFFF' : colors.text.secondary}
                                        />
                                    </View>
                                    <Text
                                        className={`font-semibold ${isSmallDevice ? 'text-sm' : 'text-base'}`}
                                        style={{
                                            color: formData.status === option.value
                                                ? colors.primary[500]
                                                : colors.text.primary,
                                        }}
                                    >
                                        {option.label}
                                    </Text>
                                    {formData.status === option.value && (
                                        <View className="ml-auto">
                                            <Ionicons name="checkmark-circle" size={24} color={colors.primary[500]} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* footer */}
            <View
                className={`flex-row items-center justify-end ${isSmallDevice ? 'px-5 pt-4 pb-4' : 'px-6 pt-6 pb-5'}`}
                style={{ backgroundColor: colors.main }}
            >
                <Button
                    text='Save'
                    onPress={handleSave}
                    bgColor={colors.primary[500]}
                    textColor={colors.neutral[100]}
                    fullWidth={true}
                    p={18}
                />
            </View>
        </KeyboardAvoidingView>
    );
}