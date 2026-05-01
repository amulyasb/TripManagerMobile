export interface TripItem {
    id: string;
    name: string;
    quantity: number;
}

export interface Trip {
    id: string;
    name: string;
    budget: number;
    startDate: string;
    endDate: string;
    destination: string;
    status: 'pending' | 'finished';
    items: TripItem[];
    description?: string;
}

export const mockTrips: Trip[] = [
    {
        id: '1',
        name: 'Summer Beach Vacation with family and friends',
        budget: 2500,
        startDate: '2024-07-15',
        endDate: '2024-07-22',
        destination: 'Miami, Florida',
        status: 'finished',
        items: [
            { id: '1-1', name: 'Sunscreen', quantity: 2, },
            { id: '1-2', name: 'Swimwear', quantity: 3, },
            { id: '1-3', name: 'Beach Towel', quantity: 2, },
            { id: '1-4', name: 'Sunglasses', quantity: 1,}
        ],
        description: 'Family beach vacation with kids'
    },
    {
        id: '2',
        name: 'Business Conference',
        budget: 1800,
        startDate: '2024-08-10',
        endDate: '2024-08-12',
        destination: 'New York, NY',
        status: 'pending',
        items: [
            { id: '2-1', name: 'Laptop', quantity: 1, },
            { id: '2-2', name: 'Notebook', quantity: 2,  },
            { id: '2-3', name: 'Business Cards', quantity: 100, },
            { id: '2-4', name: 'Formal Shoes', quantity: 1,  }
        ],
        description: 'Annual tech conference presentation'
    },
    {
        id: '3',
        name: 'Mountain Hiking',
        budget: 1200,
        startDate: '2024-09-05',
        endDate: '2024-09-08',
        destination: 'Rocky Mountains',
        status: 'pending',
        items: [
            { id: '3-1', name: 'Hiking Boots', quantity: 1,  },
            { id: '3-2', name: 'Backpack', quantity: 1, },
            { id: '3-3', name: 'Water Bottle', quantity: 2, },
            { id: '3-4', name: 'Energy Bars', quantity: 10,  },
            { id: '3-5', name: 'First Aid Kit', quantity: 1,  }
        ],
        description: 'Weekend hiking trip with friends'
    },
    {
        id: '4',
        name: 'European Tour',
        budget: 5000,
        startDate: '2024-10-01',
        endDate: '2024-10-15',
        destination: 'Paris, France',
        status: 'pending',
        items: [
            { id: '4-1', name: 'Passport Holder', quantity: 1, },
            { id: '4-2', name: 'Travel Adapter', quantity: 2,  },
            { id: '4-3', name: 'Camera', quantity: 1,  },
            { id: '4-4', name: 'Guide Book', quantity: 1,  },
            { id: '4-5', name: 'Luggage Set', quantity: 1,  }
        ],
        description: 'Two-week European adventure'
    },
    {
        id: '5',
        name: 'Weekend Camping',
        budget: 600,
        startDate: '2024-06-20',
        endDate: '2024-06-22',
        destination: 'Yellowstone Park',
        status: 'finished',
        items: [
            { id: '5-1', name: 'Tent', quantity: 1, },
            { id: '5-2', name: 'Sleeping Bag', quantity: 2, },
            { id: '5-3', name: 'Camping Stove', quantity: 1,  },
            { id: '5-4', name: 'Flashlight', quantity: 2, }
        ],
        description: 'Quick weekend getaway'
    },
    {
        id: '6',
        name: 'Ski Trip to Alps',
        budget: 3200,
        startDate: '2025-01-15',
        endDate: '2025-01-22',
        destination: 'Swiss Alps, Switzerland',
        status: 'pending',
        items: [
            { id: '6-1', name: 'Ski Jacket', quantity: 1, },
            { id: '6-2', name: 'Ski Pants', quantity: 1, },
            { id: '6-3', name: 'Thermal Underwear', quantity: 2, },
            { id: '6-4', name: 'Ski Goggles', quantity: 1, },
            { id: '6-5', name: 'Winter Boots', quantity: 1, }
        ],
        description: 'Winter ski adventure in the Swiss Alps'
    },
    {
        id: '7',
        name: 'Tokyo City Exploration',
        budget: 4200,
        startDate: '2024-11-10',
        endDate: '2024-11-20',
        destination: 'Tokyo, Japan',
        status: 'pending',
        items: [
            { id: '7-1', name: 'JR Pass', quantity: 1, },
            { id: '7-2', name: 'Pocket WiFi', quantity: 1,},
            { id: '7-3', name: 'Travel Guide', quantity: 1,  },
            { id: '7-4', name: 'Comfortable Shoes', quantity: 2, },
            { id: '7-5', name: 'Power Bank', quantity: 1,}
        ],
        description: 'Cultural exploration of Tokyo and surrounding areas'
    },
    {
        id: '8',
        name: 'Caribbean Cruise',
        budget: 5800,
        startDate: '2024-12-05',
        endDate: '2024-12-12',
        destination: 'Caribbean Islands',
        status: 'pending',
        items: [
            { id: '8-1', name: 'Swimsuits', quantity: 3, },
            { id: '8-2', name: 'Formal Wear', quantity: 2, },
            { id: '8-3', name: 'Snorkel Gear', quantity: 2,  },
            { id: '8-4', name: 'Sea Sickness Pills', quantity: 1,},
            { id: '8-5', name: 'Waterproof Phone Case', quantity: 1, }
        ],
        description: 'Luxury cruise through Caribbean islands'
    },
    {
        id: '9',
        name: 'Road Trip West Coast',
        budget: 2800,
        startDate: '2024-08-25',
        endDate: '2024-09-05',
        destination: 'California Coast',
        status: 'pending',
        items: [
            { id: '9-1', name: 'Car Emergency Kit', quantity: 1,  },
            { id: '9-2', name: 'Cooler', quantity: 1, },
            { id: '9-3', name: 'Road Atlas', quantity: 1, },
            { id: '9-4', name: 'Portable Charger', quantity: 2, },
            { id: '9-5', name: 'Camping Chairs', quantity: 2,  }
        ],
        description: 'Coastal road trip from San Francisco to San Diego'
    },
    {
        id: '10',
        name: 'Romantic Getaway',
        budget: 1900,
        startDate: '2024-09-20',
        endDate: '2024-09-23',
        destination: 'Santorini, Greece',
        status: 'pending',
        items: [
            { id: '10-1', name: 'Dress Clothes', quantity: 2,},
            { id: '10-2', name: 'Camera Tripod', quantity: 1,  },
            { id: '10-3', name: 'Wine Carrier', quantity: 1,  },
            { id: '10-4', name: 'Beach Cover-up', quantity: 2,  },
            { id: '10-5', name: 'Sunscreen SPF 50', quantity: 2, }
        ],
        description: 'Romantic couples retreat in Santorini'
    },
    {
        id: '11',
        name: 'Music Festival Experience',
        budget: 1500,
        startDate: '2024-07-28',
        endDate: '2024-07-30',
        destination: 'Austin, Texas',
        status: 'finished',
        items: [
            { id: '11-1', name: 'Festival Tickets', quantity: 2, },
            { id: '11-2', name: 'Hydration Pack', quantity: 1,  },
            { id: '11-3', name: 'Ear Protection', quantity: 2,  },
            { id: '11-4', name: 'Comfortable Sandals', quantity: 1,},
            { id: '11-5', name: 'Portable Fan', quantity: 1,  }
        ],
        description: 'Weekend music festival with friends'
    }
];

// Sample usage in your component
export const userTrips = mockTrips;