import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface CustomButtonProps {
    text: string;
    onPress?: () => void;
    bgColor?: string;
    textColor?: string;
    fullWidth?: boolean;
    fontWeight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
    fontSize?: number;
    p?: number;
    m?: number;
    width?: number;
    icon?: React.ReactNode;
}

const Button: React.FC<CustomButtonProps> = ({
    text,
    onPress,
    bgColor = '#3B82F6',
    textColor = 'white',
    fullWidth = true,
    fontWeight = 'bold',
    fontSize = 18,
    p = 0,
    m = 0,
    width = 200,
    icon
}) => {
    return (
        <TouchableOpacity
            style={{
                backgroundColor: bgColor,
                borderRadius: 12,
                width: fullWidth ? '100%' : width,
                padding: p,
                margin: m,


            }}
            onPress={onPress}
        >
            {icon ? (
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                }}>
                    {icon}
                    <Text
                        style={{
                            color: textColor,
                            fontWeight: fontWeight,
                            textAlign: 'center',
                            fontSize: fontSize,
                        }}
                    >
                        {text}
                    </Text>
                </View>
            ) : (
                <Text
                    style={{
                        color: textColor,
                        fontWeight: fontWeight,
                        textAlign: 'center',
                        fontSize: fontSize,
                    }}
                >
                    {text}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default Button;