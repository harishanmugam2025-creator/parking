# Mobile App Guide

## Frameworks

- **Core:** React Native + Expo
- **Language:** TypeScript
- **UI:** React Native Paper / NativeBase
- **Maps:** React Native Mapbox GL (MapLibre) / OpenStreetMap
- **State:** Redux Toolkit / Zustand

## Navigation

React Navigation will be used for routing.

- **Auth Stack:** Login, Register screens.
- **Main Tab Navigator:** Map/Search, Bookings, Profile.
- **Owner Stack:** Dashboard, Add Space, Manage Bookings.

## Screens Overview

### Driver

- `MapScreen`: Interactive map with parking pins.
- `ParkingDetails`: Info, price, reviews for a selected spot.
- `BookingFlow`: Time selection and payment entry.

### Owner

- `OwnerDashboard`: Quick stats and active spaces.
- `AddSpaceForm`: Location tagging, photo upload, slot capacity.

## State Management

- **User Slice:** Auth token, user profile, role.
- **Location Slice:** Current GPS coordinates, search radius.
- **Booking Slice:** Active booking status, cart/checkout temporary data.

## API Integration

- Uses Axios or Fetch wrapper.
- Interceptors to inject JWT token into `Authorization` headers.

## Push Notifications

- Integrated via Expo Notifications / Firebase Cloud Messaging (FCM).
- Used for booking confirmations, impending expiry warnings.
