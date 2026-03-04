# Expo Auth Template

A production-ready authentication template for Expo (React Native) apps using PocketBase as the backend. Dark-themed, TypeScript, file-based routing with expo-router.

---

## What's Included

- Home / landing screen with customizable app name, tagline, icon, and feature pills
- Register screen (username + email + password + confirm password)
- Login screen (email or username + password)
- OTP verification screen (6-digit code sent to email via PocketBase)
- Dashboard placeholder screen (replace with your app content)
- Global auth state via React Context
- Persistent login via AsyncStorage
- Full error handling with human-readable messages
- Safe area, keyboard avoiding, dark theme throughout

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Expo + expo-router | React Native framework + file-based routing |
| PocketBase | Backend (auth, database, OTP email) |
| TypeScript | Type safety |
| AsyncStorage | Persistent auth sessions |
| react-native-safe-area-context | Safe area handling |

---

## File Structure

```
├── app/                          # Routes (expo-router)
│   ├── _layout.tsx               # Root layout, AuthProvider, NavigationGuard
│   ├── index.tsx                 # Home screen route
│   ├── login.tsx                 # Login route
│   ├── register.tsx              # Register route
│   ├── otp.tsx                   # OTP verification route
│   └── dashboard.tsx             # Dashboard route (protected)
│
└── src/
    ├── api/
    │   ├── pb.ts                 # PocketBase client + AsyncStorage persistence
    │   └── auth.ts               # login, register, requestOTP, verifyOTP, logout
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx        # 4 variants: primary, secondary, ghost, danger
    │   │   ├── Input.tsx         # Label, error state, password show/hide
    │   │   ├── Card.tsx          # Surface container
    │   │   ├── Typography.tsx    # Heading, Subheading, BodyText, Caption
    │   │   └── index.ts          # Barrel export
    │   └── layout/
    │       └── Screen.tsx        # SafeAreaView + KeyboardAvoidingView wrapper
    │
    ├── constants/
    │   └── theme.ts              # Colors, FontSize, Spacing, Radius
    │
    ├── context/
    │   └── AuthContext.tsx       # Global auth state + error parsing
    │
    ├── hooks/
    │   └── useAuth.ts            # Re-exports useAuth from context
    │
    ├── screens/
    │   ├── HomeScreen.tsx        # Landing screen (customizable)
    │   ├── LoginScreen.tsx       # Login form
    │   ├── RegisterScreen.tsx    # Register form
    │   ├── OTPScreen.tsx         # 6-digit OTP input
    │   └── DashboardScreen.tsx   # Placeholder dashboard
    │
    └── types/
        └── index.ts              # User, AuthState types
```

**Total: 22 files**

---

## Auth Flow

```
Home
 ├── Register → OTP screen → (verify code) → Dashboard
 └── Login → (email or username + password) → Dashboard
```

OTP is sent to the user's email via PocketBase's built-in OTP system. No third-party email service is needed if SMTP is configured in PocketBase.

---

## Setup Instructions

### 1. Copy template files into your Expo project

Copy the `app/` and `src/` folders into your Expo project root.

### 2. Install dependencies

```bash
npx expo install pocketbase @react-native-async-storage/async-storage expo-splash-screen react-native-safe-area-context
```

### 3. Configure tsconfig.json path alias

```json
{
  "compilerOptions": {
    "paths": {
      "@src/*": ["./src/*"]
    }
  }
}
```

### 4. Set up PocketBase

Download PocketBase from https://pocketbase.io/docs/ and run it:

```bash
# Mac/Linux
./pocketbase serve --http="0.0.0.0:8090"

# Windows
.\pocketbase.exe serve --http="0.0.0.0:8090"
```

Open the admin UI at http://127.0.0.1:8090/_/ and:

1. Create a superuser account when prompted
2. Go to the **users** collection → ⚙️ Settings
3. **Fields tab** → add a `username` field (Text, Required, Unique)
4. **Options tab → Identity/Password** → add `username` to Unique identity fields
5. **Options tab → OTP** → enable OTP, set duration to `300` seconds
6. **API Rules tab** → clear the Create rule (leave blank)
7. Set up SMTP under **Settings → Mail settings** (Gmail app password works)

### 5. Update your PocketBase URL

Open `src/api/pb.ts` and replace:

```ts
const PB_URL = Platform.OS === 'web'
  ? 'http://127.0.0.1:8090'
  : 'http://YOUR_LOCAL_IP:8090'; // ← your machine's local IP or ngrok URL
```

Find your local IP:
- Windows: run `ipconfig` → look for WiFi IPv4 Address
- Mac/Linux: run `ifconfig` → look for inet under en0

For remote access (outside local WiFi), use ngrok:
```bash
ngrok http 8090
# Use the https URL provided
```

### 6. Customize the Home screen

Open `src/screens/HomeScreen.tsx` and update the top constants:

```ts
const APP_NAME = 'Your App';
const APP_TAGLINE = 'Your tagline here.';
const APP_ICON = '✦';
const FEATURE_PILLS = ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'];
```

### 7. Replace the Dashboard

Open `src/screens/DashboardScreen.tsx` and replace the placeholder content with your app's main UI.

---

## Customizing the Theme

All colors, font sizes, spacing and border radii are in `src/constants/theme.ts`.

```ts
export const Colors = {
  background: '#0A0A0F',   // main background
  accent: '#7C6FF7',       // primary brand color (purple by default)
  ...
};
```

Change `accent` to your brand color and everything updates automatically.

---

## Error Messages

The template handles PocketBase errors and shows friendly messages:

| Situation | Message |
|---|---|
| Email already registered | "This email is already registered." |
| Username taken | "This username is already taken." |
| Wrong credentials | "Invalid details. Please check and try again." |
| Wrong OTP | "Invalid or expired OTP. Try again." |
| PocketBase down | "Service not found. Is PocketBase running?" |
| API rules blocking | "Action not allowed. Check PocketBase API rules." |

---

## Building for Android

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS (first time only)
eas build:configure

# Build APK
eas build --platform android --profile preview

# Build optimized release APK
eas build --platform android --profile production
```

Add to `app.json` for smaller builds:
```json
"android": {
  "enableProguardInReleaseBuilds": true,
  "enableShrinkResourcesInReleaseBuilds": true
}
```

---

## Notes

- Auth session persists across app restarts via AsyncStorage
- NavigationGuard in `_layout.tsx` handles all redirects automatically
- Back buttons use `router.replace('/')` instead of `router.back()` to avoid navigation history errors
- SafeAreaView is from `react-native-safe-area-context` (not react-native) to avoid deprecation warnings
