# Jasun Katering - Customer Website

Website customer untuk Jasun Katering - platform pemesanan katering online untuk berbagai acara.

## 🚀 Tech Stack

- **Framework**: Next.js 16.2.7 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **Backend**: Firebase Authentication + Realtime Database
- **Language**: JavaScript

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server (port 3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Access

- **Development**: `http://localhost:3000`
- **Production**: Configure in deployment

Customer app runs on **port 3000** by default.

## 🎯 Features

- Landing page with company information
- Menu browsing
- User registration and login
- Customer dashboard
- Order history
- Profile management
- Cart functionality
- Responsive design

## 📁 Main Routes

- `/customer` - Landing page
- `/customer/menu` - Browse menu
- `/customer/daftar` - Customer registration
- `/customer/masuk` - Customer login
- `/customer/dashboard` - Customer dashboard
- `/customer/profil` - Profile management
- `/customer/tentang-kami` - About us
- `/customer/syarat-ketentuan` - Terms and conditions

## 🔧 Environment Variables

Create `.env.local` file:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Manual
```bash
npm run build
npm start
```

## 🔒 Admin Panel

Admin functionality is in a **separate application**:
- **Location**: `D:\jasunkatering-admin`
- **Port**: 3001
- **Repository**: Separate codebase

For admin access, see the admin app documentation.

## 📚 Documentation

- See `docs/` folder for detailed documentation
- `AGENTS.md` for AI agent instructions

## ⚠️ Important Notes

- Never commit `.env.local` to git
- Firebase Auth is browser-wide (shared session between apps)

## 📄 License

Private - Jasun Katering
