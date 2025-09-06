# ProductScope Prototype

A fast, mobile-first prototype website for ProductScope — a student-first fintech MVP for Indian college students. This interactive prototype simulates core user flows with mock data and local state persistence.

## 🎯 Project Overview

ProductScope is a comprehensive fintech solution designed specifically for Indian college students. This prototype demonstrates the core user journey from onboarding to financial management with realistic interactions and data.

## 🚀 Features

- **Interactive Prototype**: Complete user flows from onboarding to financial summary
- **Mobile-First Design**: App-like shell optimized for smartphone usage
- **Local State Management**: React hooks + localStorage persistence (no backend required)
- **Mock APIs**: Simulated banking connections and financial operations
- **Persona-Based Experience**: Customized journey based on student profiles
- **Smart Nudges**: AI-powered financial recommendations
- **PNG Export**: Client-side snapshot export using html2canvas
- **Framer Motion**: Smooth transitions and micro-interactions

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── prototype/         # Prototype flow routes
│   │   ├── onboarding/    # Welcome → Persona → Goals
│   │   ├── connect/       # Bank/UPI connection
│   │   ├── split/         # Bill splitting
│   │   ├── budget/        # Budget management
│   │   ├── nudges/        # Smart recommendations
│   │   ├── summary/       # Financial snapshot
│   │   ├── layout.tsx     # Prototype layout with toast provider
│   │   └── page.tsx       # Prototype router
│   ├── api/               # Mock API endpoints
│   │   ├── connect/       # Banking connection simulation
│   │   ├── split/         # Split creation
│   │   └── feedback/      # User feedback collection
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout (simplified)
│   └── page.tsx           # Landing page
├── components/            # Reusable React components
│   ├── AppShell.tsx       # App-like navigation shell
│   ├── StepHeader.tsx     # Step indicators
│   ├── PersonaCard.tsx    # User persona selection
│   ├── ProviderButton.tsx # Bank/UPI provider selection
│   ├── SplitEditor.tsx    # Bill splitting interface
│   ├── BudgetRow.tsx      # Budget category sliders
│   ├── NudgeCard.tsx      # Smart recommendation cards
│   ├── SummaryCard.tsx    # Financial summary with PNG export
│   └── Toast.tsx          # Success/error notifications
├── content/               # JSON content files
│   ├── site.json          # Global site data
│   ├── personas.json      # User personas with financial profiles
│   ├── providers.json     # Banking/UPI providers
│   ├── categories.json    # Budget categories with defaults
│   ├── mockUser.json      # User profiles by persona
│   ├── transactions.json  # Mock transaction data
│   └── copy.json          # All UI text and labels
└── hooks/                 # Custom React hooks
    └── usePrototypeStore.ts # Local state management
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd productscope-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎮 Using the Prototype

### Quick Start
1. Click **"Start Prototype"** on the landing page
2. Complete the 3-step onboarding process
3. Experience all 6 prototype flows:
   - **Onboarding**: Choose persona and set financial goals
   - **Connect**: Link mock bank/UPI accounts
   - **Split**: Create and manage bill splits
   - **Budget**: Set monthly spending limits
   - **Nudges**: Receive and apply smart recommendations
   - **Summary**: View financial snapshot and export PNG

### Reset Demo
- Click **"Reset Demo"** on landing page to clear all data
- Or use the restart button in the summary page
- All data is stored locally (localStorage) - no server required

### Prototype Routes
- `/` - Landing page with demo controls
- `/prototype/onboarding` - User setup flow
- `/prototype/connect` - Account connection
- `/prototype/split` - Bill splitting
- `/prototype/budget` - Budget management  
- `/prototype/nudges` - Smart recommendations
- `/prototype/summary` - Financial overview

## 📝 Content Management

All prototype content is stored in JSON files in the `src/content/` directory. Edit these files to customize the experience without code changes:

### Core Content Files

#### `personas.json` - User Personas
- 4 student personas (Engineering, Commerce, Creative, Graduate)
- Pain points, goals, and financial profiles
- Used for onboarding and experience personalization

#### `providers.json` - Banking/UPI Providers
- Mock financial service providers
- Logos, descriptions, and connection simulation
- Used in the connect flow

#### `categories.json` - Budget Categories
- Spending categories with icons and descriptions
- Default budget amounts per persona
- Used in budget management flow

#### `mockUser.json` - User Profiles
- Monthly allowance and financial goals by persona
- City type and college tier information
- Used for budget validation and recommendations

#### `transactions.json` - Mock Transaction Data
- Sample spending history for nudge generation
- Merchant names, amounts, and categories
- Used to simulate spending analysis

#### `copy.json` - UI Text and Labels
- All button labels, headings, and descriptions
- Error messages and success notifications
- Organized by prototype step for easy editing

### Customization Examples

```json
// Change persona goals in personas.json
"goals": [
  "Build emergency fund",
  "Save for laptop upgrade", 
  "Learn investment basics"
]

// Add new budget category in categories.json
{
  "id": "healthcare",
  "name": "Healthcare & Wellness",
  "icon": "🏥",
  "defaultBudgetByPersona": {
    "engineering-student": 1500
  }
}

// Update UI text in copy.json
"onboarding": {
  "welcome": {
    "title": "Welcome to Your Financial Journey!"
  }
}
```

## 🎨 Design System

The prototype uses a mobile-first design system with app-like interactions:

### Color Palette
- **Primary**: Deep blue (#0f172a) - Professional, trustworthy
- **Accent**: Teal (#14b8a6) - Fresh, modern fintech feel  
- **Success**: Green (#10b981) - Positive actions, savings
- **Warning**: Yellow (#f59e0b) - Alerts, spending limits
- **Error**: Red (#ef4444) - Over-budget, failed actions

### Typography
- **Font**: System font stack for performance
- **Headings**: Bold, clear hierarchy
- **Body**: Readable, accessible contrast ratios

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Gradient backgrounds, hover states
- **Progress**: Step indicators, completion bars
- **Toasts**: Slide-in notifications from bottom

### Mobile-First Approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Touch Targets**: Minimum 44px for accessibility
- **Gestures**: Swipe, tap, and scroll optimized

## 🔧 Technical Architecture

### State Management
- **usePrototypeStore**: Custom hook with localStorage persistence
- **React Context**: Toast notifications and global state
- **Local Storage**: All data persisted client-side under `productscope/prototype/v1`

### API Simulation
- **Mock Endpoints**: `/api/connect`, `/api/split`, `/api/feedback`
- **Realistic Delays**: Simulated network latency
- **Error Handling**: Success/failure states with proper UX

### Performance
- **Next.js 14**: App Router for optimal performance
- **Framer Motion**: Hardware-accelerated animations
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Next.js automatic optimization

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Setup
No environment variables required - fully client-side prototype.

### Hosting Options
- **Vercel**: Recommended (one-click deployment)
- **Netlify**: Static hosting with form handling
- **GitHub Pages**: Free static hosting
- **Any static host**: Builds to standard HTML/CSS/JS

## 🧪 Development Notes

### Adding New Prototype Steps
1. Create new route in `/app/prototype/[step]/page.tsx`
2. Add step to navigation in `AppShell.tsx`
3. Update `totalSteps` count across components
4. Add content to `copy.json`

### Customizing Personas
1. Edit `personas.json` with new profiles
2. Update `mockUser.json` with corresponding data
3. Adjust `categories.json` default budgets
4. Regenerate nudges logic in nudges page

### Modifying Financial Logic
- **Budget validation**: See `budget/page.tsx`
- **Split calculations**: See `SplitEditor.tsx`
- **Nudge generation**: See `nudges/page.tsx`
- **Summary calculations**: See `summary/page.tsx`

### Colors
- **Primary**: Blue tones (#1e40af to #172554)
- **Accent**: Teal tones (#0d9488 to #042f2e)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Scale**: Consistent heading hierarchy (h1-h6)
- **Body**: Readable line heights and spacing

### Components
- **Cards**: Multiple variants (default, hover, bordered, elevated)
- **Buttons**: Primary, secondary, and tertiary styles
- **Forms**: Accessible form controls with validation
- **Navigation**: Responsive nav with mobile menu

## 🔧 Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint checks

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Next.js recommended configuration
- **Prettier**: Code formatting (if configured)

### Performance Optimizations

- Next.js App Router for optimal loading
- Image optimization with next/image
- Font optimization with next/font
- CSS optimization with TailwindCSS

## 📱 Responsive Design

The website is built mobile-first with breakpoints:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+
- **Large**: 1280px+

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast color ratios
- Skip-to-content links
- Screen reader compatibility

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Platform Deployment

This project can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Digital Ocean App Platform**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m 'Add new feature'`
6. Push to your branch: `git push origin feature/new-feature`  
7. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email**: team@productscope.dev
- **LinkedIn**: [linkedin.com/company/productscope](https://linkedin.com/company/productscope)
- **GitHub**: [github.com/productscope](https://github.com/productscope)

## 🙏 Acknowledgments

- User research participants across Delhi, Mumbai, and Bangalore
- Advisory team for strategic guidance
- Design inspiration from leading fintech products
- Open source community for tools and libraries

---

Built with ❤️ for the future of student finance in India.
