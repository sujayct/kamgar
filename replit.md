# KrushiSeva - Replit Project Guide

## Overview

KrushiSeva is a mobile-first React Native (Expo) application designed to connect rural Maharashtra farmers and households with local workers for agriculture and household services. The app enables instant, location-based matching between job seekers and employers through category-based worker discovery with direct call/chat functionality.

The application targets low digital literacy users with large touch targets, icon-driven interfaces, and bilingual support (Marathi primary, Hindi secondary). It follows a practical, accessible rural design aesthetic with earthy green as the primary color representing agriculture and growth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native with Expo SDK 54, using the new architecture
- **Navigation**: React Navigation v7 with native stack navigators and bottom tabs
- **State Management**: React Context (AppContext) for global app state, TanStack React Query for server state
- **UI Components**: Custom themed components with Reanimated animations and haptic feedback
- **Styling**: StyleSheet-based with a centralized theme system (AppColors, Typography, Spacing constants)

### Dual User Flow Pattern
The app implements two distinct user experiences based on role selection post-authentication:
1. **User Flow** (Farmers/Households): Post work requirements → Browse/search workers → Contact workers
2. **Worker Flow**: View available jobs → Set availability status → Manage profile

### Backend Architecture
- **Server**: Express.js (v5) with TypeScript
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Storage**: Currently uses in-memory storage (MemStorage class) with interface abstraction for easy database migration

### Authentication Design
- Mobile OTP-based authentication (UI implemented, backend integration pending)
- Role-based access control (user vs worker) determined post-login
- Session persistence via AsyncStorage

### Path Aliasing
- `@/` maps to `./client/` for frontend imports
- `@shared/` maps to `./shared/` for shared code between client and server

## External Dependencies

### Database
- PostgreSQL via Drizzle ORM (schema defined in `shared/schema.ts`)
- Database URL configured through `DATABASE_URL` environment variable
- Migrations output to `./migrations` directory

### Key Third-Party Packages
- **expo-haptics**: Tactile feedback for user interactions
- **expo-blur**: iOS-style blur effects for navigation elements
- **react-native-reanimated**: Smooth animations for UI interactions
- **react-native-gesture-handler**: Touch gesture handling
- **@react-native-async-storage/async-storage**: Local data persistence

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required for database operations)
- `EXPO_PUBLIC_DOMAIN`: API server domain for client-server communication
- `REPLIT_DEV_DOMAIN` / `REPLIT_DOMAINS`: CORS configuration for Replit hosting

### Build & Development
- Expo bundler for React Native development
- esbuild for server-side TypeScript compilation
- tsx for development server execution