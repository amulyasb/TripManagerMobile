import { colors } from './color';

// In @/constants/status.ts
export const getStatusIcon = (status: 'pending' | 'finished'): any => {
    switch (status) {
        case 'finished': return 'checkmark-circle';
        case 'pending': return 'hourglass-outline';
        default: return 'ellipse-outline';
    }
};

export const getStatusColor = (status: 'pending' | 'finished' ): string => {
    switch (status) {
        case 'finished': return '#10B981';
        case 'pending': return '#F59E0B';
        default: return colors.neutral[400];
    }
};

// You can also export status types if needed
export type TripStatus = 'pending' | 'finished' ;