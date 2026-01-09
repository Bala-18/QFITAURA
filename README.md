# QFIT Aura - TB Detection and Management System

A comprehensive mobile-responsive web application for Tuberculosis detection and management, featuring separate portals for healthcare providers and patients.

## 🏥 Features

### Doctor Portal
- **Authentication**: Secure login with biometric support
- **Dashboard**: Real-time test results, statistics, and patient updates
- **Test Results**: Detailed analysis with interactive fluorescence graphs and bacterial load visualization
- **Patient Management**: Complete patient list with medical history and adherence tracking
- **Treatment Prescription**: Medication management with dosing and schedules
- **Device Management**: Bluetooth device connectivity and calibration tracking
- **Analytics & Reports**: Testing trends, bacterial load distribution, and export capabilities
- **Settings**: Profile, notifications, security, and help center

### Patient Portal
- **Authentication**: Secure login with biometric support
- **Dashboard**: Treatment progress, medication adherence, and upcoming appointments
- **Medication Tracker**: Detailed medication schedule with adherence visualization
- **Test Results History**: Visual trend graphs showing improvement over time
- **Appointment Scheduler**: Book appointments, view history, and reschedule options
- **Progress Tracking**: Treatment milestones, achievements, and motivational content
- **Education Center**: TB information, videos, articles, and FAQs
- **Side Effects Reporting**: Interactive symptom reporting with severity levels
- **Chat with Doctor**: Real-time messaging with quick replies
- **Settings**: Profile, notifications, privacy, and emergency contacts

## 🚀 Technology Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM v6
- **State Management**: Zustand with persistence
- **UI Components**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Notifications**: react-hot-toast
- **Build Tool**: Vite

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd QFITAURA
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🔐 Demo Credentials

### Doctor Login
- **Email**: sarah.johnson@hospital.com
- **Password**: password123

### Patient Login
- **Patient ID**: PAT-2024-001
- **Password**: password123

## 📱 Mobile Responsive

The application is optimized for mobile devices with:
- Touch-optimized UI (44px minimum tap targets)
- Mobile-first responsive design
- Swipe gestures support
- Bottom navigation for easy access
- Progressive Web App (PWA) ready

## 🎨 Design System

- **Doctor Portal**: Primary Blue (#2E5BFF)
- **Patient Portal**: Primary Green (#10B981)
- **Mobile-First**: Optimized for iPhone 14 Pro (393px width)
- **Consistent UI**: Shared design system with cards, badges, and progress bars

## 📂 Project Structure

```
src/
├── components/       # Shared components (Layout, StatCard, etc.)
├── screens/          # Screen components
│   ├── doctor/      # Doctor app screens
│   └── patient/     # Patient app screens
├── store/           # State management (Zustand)
├── data/            # Mock data
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## 🔄 App Switcher

Toggle between Doctor and Patient portals using the menu button in the top-right corner. Each portal maintains its own navigation and state.

## 🛠️ Development

The application uses:
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Vite for fast development and building

## 📄 License

This project is private and proprietary.

## 👥 Support

For support and questions, please contact the development team.

---

**QFIT Aura** - Empowering TB Detection and Management

