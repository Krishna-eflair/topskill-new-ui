# TopSkill - Full-Stack Web Application

A comprehensive platform that connects talented professionals with great opportunities. Built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### Pages and Routes
- **Landing Page** (`/`) - Product information and navigation
- **Authentication Pages**:
  - `/login/recruiter`, `/signup/recruiter` - Recruiter authentication
  - `/login/talent`, `/signup/talent` - Talent authentication  
  - `/login/admin`, `/signup/admin` - Admin authentication
- **Dashboard Pages**:
  - `/dashboard/recruiter` - Recruiter dashboard with job management
  - `/dashboard/talent` - Talent dashboard with job search
  - `/dashboard/admin` - Admin dashboard with system management

### Key Features
- **Modular Component Architecture** - Reusable layouts and components
- **Form Validation** - Basic validation for required fields
- **Responsive Design** - Mobile-friendly interface
- **Type Safety** - Full TypeScript implementation
- **User-Specific Sidebars** - Different navigation for each user type

## 🛠️ Technology Stack

- **Framework**: Next.js 15.4.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **Routing**: Next.js file-based routing

## 📁 Project Structure

```
topskill/
├── components/
│   ├── layouts/
│   │   ├── AuthLayout.tsx      # Authentication page layout
│   │   └── DashboardLayout.tsx  # Dashboard page layout
│   ├── navigation/
│   │   └── Sidebar.tsx         # User-specific sidebar navigation
│   └── forms/
│       └── AuthForm.tsx        # Reusable authentication form
├── pages/
│   ├── index.tsx               # Landing page
│   ├── login/
│   │   ├── recruiter.tsx
│   │   ├── talent.tsx
│   │   └── admin.tsx
│   ├── signup/
│   │   ├── recruiter.tsx
│   │   ├── talent.tsx
│   │   └── admin.tsx
│   └── dashboard/
│       ├── recruiter.tsx
│       ├── talent.tsx
│       └── admin.tsx
└── styles/
    └── globals.css             # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd topskill
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 User Types

### Recruiter
- Post and manage job listings
- Review candidate applications
- Schedule interviews
- Track hiring analytics

### Talent
- Search and apply for jobs
- Manage profile and skills
- Track application status
- View recommended opportunities

### Admin
- Manage platform users
- Monitor system health
- Generate reports
- Configure platform settings

## 🔧 Customization

The application is built with a modular approach, making it easy to:

- Add new user types
- Extend dashboard functionality
- Customize styling with Tailwind CSS
- Add new authentication methods
- Integrate with external APIs

## 📝 Development Notes

- All components use functional components with React Hooks
- TypeScript provides type safety throughout the application
- Tailwind CSS ensures consistent styling
- Next.js file-based routing simplifies navigation
- Form validation is handled client-side with basic requirements

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
