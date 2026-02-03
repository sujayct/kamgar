# KrushiSeva - Design Guidelines

## Brand Identity
**Purpose**: Connect rural Maharashtra farmers and households with local workers for agriculture and household services through instant, location-based matching.

**Aesthetic Direction**: Practical & Accessible Rural Design
- Earthy, trustworthy green as primary (agriculture/growth)
- Warm orange for actions and alerts (energy/urgency)
- Large touch targets optimized for low digital literacy
- Minimal text, icon-driven interface
- Bilingual: Marathi (primary) + Hindi

**Memorable Element**: Category-based worker discovery with instant call/chat - no complex forms or barriers between user and worker.

## Navigation Architecture

**Root Navigation**: Tab Navigation (3 tabs)

**Authentication**: Required - Mobile OTP only
- Login screen (entry point)
- Role selection: User (Farmer/Household) or Worker

### User Flow Screens:
1. **Home** (Tab 1) - Post work requirement
2. **Find Workers** (Tab 2) - Browse/search workers
3. **Profile** (Tab 3) - User settings

### Worker Flow Screens:
1. **Jobs** (Tab 1) - Available job notifications
2. **Availability** (Tab 2) - Set work status
3. **Profile** (Tab 3) - Worker profile settings

## Screen-by-Screen Specifications

### 1. Login Screen
**Purpose**: Authenticate via mobile OTP
- **Header**: Custom - App logo "KrushiSeva" + tagline in Marathi
- **Layout**: Centered form
  - Language selector (Marathi/Hindi toggle buttons)
  - Mobile number input (large, 10-digit)
  - "Send OTP" button (full-width, primary green)
  - "Login as Worker" link below
- **Safe Area**: Standard (no tab bar)

### 2. Role Selection Screen (Post-Login)
**Purpose**: Choose user type
- **Header**: Transparent with back button
- **Layout**: Two large cards
  - User card: Farmer/household icon + "मी कामगार शोधत आहे"
  - Worker card: Worker icon + "मी कामगार आहे"
- **Safe Area**: Top inset only

### 3. Home Screen (User) - Post Work Requirement
**Purpose**: Create work request
- **Header**: Transparent, location badge (top-right)
- **Layout**: Scrollable form
  - Location selector (GPS + manual village input)
  - Service category grid (2 columns):
    - Farming, Housekeeping, Painter, Electrician, Plumber, Other
  - Work details: Date picker, duration, number of workers, wage expectation
  - "Post Requirement" button (bottom, primary)
- **Safe Area**: Bottom inset = tabBarHeight + 20px
- **Empty State**: "Select category to begin"

### 4. Find Workers Screen (User)
**Purpose**: Browse nearby workers by category
- **Header**: Search bar + filter icon
- **Layout**: Scrollable list
  - Map view (collapsible, 200px height)
  - Worker cards (list format):
    - Avatar (circular, 60px, green background with initial)
    - Name, village, experience
    - Status badge (Available/Busy)
    - Quick actions: Call + Chat icons
- **Safe Area**: Bottom inset = tabBarHeight + 20px
- **Empty State**: "No workers found nearby" with illustration

### 5. Worker Detail Screen (Modal)
**Purpose**: View worker profile + initiate contact
- **Header**: Back button + worker name
- **Layout**: Scrollable
  - Large avatar, name, village
  - Skills/categories (chips)
  - Experience, daily wage
  - Call + Chat buttons (sticky bottom)
- **Safe Area**: Bottom inset = 20px

### 6. Profile Screen (User)
**Purpose**: Account settings
- **Header**: "Profile" title
- **Layout**: Scrollable list
  - Display name, mobile number
  - Language preference toggle
  - Logout button (bottom)
- **Safe Area**: Bottom inset = tabBarHeight + 20px

### 7. Jobs Screen (Worker)
**Purpose**: View available work requests
- **Header**: Notifications badge (top-right)
- **Layout**: Scrollable list of job cards
  - Job title, category icon
  - Location, date, wage
  - Accept/Reject buttons
- **Safe Area**: Bottom inset = tabBarHeight + 20px
- **Empty State**: "No jobs available now"

### 8. Availability Screen (Worker)
**Purpose**: Set work status
- **Header**: "Availability" title
- **Layout**: Center-aligned
  - Large status toggle (Available/Busy/Not Available)
  - Selected categories display
  - "Update Categories" button
- **Safe Area**: Bottom inset = tabBarHeight + 20px

### 9. Worker Profile Screen (Worker)
**Purpose**: Edit worker details
- **Header**: "My Profile"
- **Layout**: Scrollable form
  - Name, village, mobile
  - Skills selection (multi-select grid)
  - Daily wage input
  - Experience input
  - Logout button
- **Safe Area**: Bottom inset = tabBarHeight + 20px

## Color Palette
- **Primary**: #2e7d32 (Forest Green) - Buttons, headers, active states
- **Primary Light**: #4caf50 (Lighter Green) - Hovers, avatars
- **Secondary**: #ff9800 (Orange) - CTAs, alerts, notifications
- **Background**: #f5f5f5 (Light Gray)
- **Surface**: #ffffff (White) - Cards, screens
- **Text Primary**: #333333
- **Text Secondary**: #666666
- **Border**: #dddddd
- **Success**: #4caf50
- **Warning**: #ff9800

## Typography
- **Font Family**: Segoe UI (system fallback)
- **Type Scale**:
  - H1 (Headers): 24px, Bold
  - H2 (Subheaders): 20px, Semi-Bold
  - Body Large: 18px, Regular
  - Body: 16px, Regular
  - Caption: 14px, Regular
  - Small: 12px, Regular

## Visual Design
- **Icons**: Font Awesome 6.4 (solid style for category icons)
- **Button Press**: Lighten background 10% on touch
- **Cards**: 10px border-radius, subtle shadow (0 2px 8px rgba(0,0,0,0.1))
- **Input Fields**: 10px border-radius, light gray background (#f9f9f9), 1px border
- **Status Badges**: 20px border-radius, colored backgrounds with matching text

## Assets to Generate

1. **icon.png** - App icon
   - Green tractor/farmer silhouette on orange circle
   - WHERE USED: Device home screen

2. **splash-icon.png** - Splash screen logo
   - KrushiSeva text + farmer-worker handshake icon
   - WHERE USED: App launch screen

3. **empty-workers.png** - Empty worker list illustration
   - Simple line art of person looking at empty horizon
   - WHERE USED: Find Workers screen (when no results)

4. **empty-jobs.png** - Empty jobs illustration
   - Simple line art of checklist/clipboard with checkmark
   - WHERE USED: Jobs screen (worker view, when no jobs)

5. **category-farming.png** - Farming category icon
   - Simple tractor or wheat icon, green
   - WHERE USED: Category selection grid

6. **category-housekeeping.png** - Housekeeping icon
   - Simple broom or house icon
   - WHERE USED: Category selection grid

7. **category-painter.png** - Painter icon
   - Simple paint roller icon
   - WHERE USED: Category selection grid

8. **category-electrician.png** - Electrician icon
   - Simple lightning bolt or plug icon
   - WHERE USED: Category selection grid

9. **category-plumber.png** - Plumber icon
   - Simple wrench or pipe icon
   - WHERE USED: Category selection grid

10. **user-avatar-default.png** - Default user avatar
    - Simple person silhouette on green circle
    - WHERE USED: Profile screens, worker cards