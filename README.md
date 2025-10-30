## GitHub Actions: Deploy to Cloud Run

This repo ships with a GitHub Actions workflow that builds the Docker image and deploys to Google Cloud Run on pushes to `main`.

### Required setup

Create the following repository variables and/or secrets in GitHub → Settings → Secrets and variables.

Variables (Repository variables):

- `GCP_PROJECT_ID` – your GCP project id
- `GCP_REGION` – Cloud Run region (e.g. `asia-east1`)
- `GAR_REPO` – Artifact Registry repo name (e.g. `frontend`)
- `GAR_LOCATION` – Artifact Registry location (e.g. `asia-east1`)
- `CLOUD_RUN_SERVICE` – Cloud Run service name (defaults to `wx-fmgt-frontend`)

Authentication (choose one):

1) Workload Identity Federation (recommended)
- Secrets: `WIF_PROVIDER`, `WIF_SERVICE_ACCOUNT`

2) Or Service Account JSON key
- Secret: `GCP_SA_KEY` (JSON content of a service account with roles: `Artifact Registry Writer` and `Cloud Run Admin`)

The workflow file is at `.github/workflows/cloud-run.yml`.

# Webxense Fleet Management Frontend

A modern, full-featured **Fleet Management System** built with Next.js, TypeScript, and React. This application provides comprehensive tools for managing vehicles, drivers, shifts, maintenance, and analytics across multiple user roles.

---

## 🚀 Features

### **Core Modules**

#### **1. Fleet Management**
- **Vehicles**: Complete vehicle lifecycle management with detailed profiles, documentation, and history
- **Vehicle Groups**: Organize vehicles into logical groups for better management
- **Drivers**: Driver profiles, licenses, certifications, and performance tracking
- **Owners**: Vehicle ownership and rental agreement management
- **Shifts**: Schedule and track driver shifts with calendar views
- **Shift Analytics**: Real-time analytics and reporting on shift performance
- **Maintenance**: Track vehicle maintenance schedules, repairs, and service history
- **Accidents**: Document and manage accident reports with insurance integration
- **Agreements**: Manage rental and leasing agreements
- **Price Models**: Configure flexible pricing structures for vehicle rentals

#### **2. Authentication & Authorization**
- **Multi-tenant Architecture**: Workspace-based isolation
- **Role-Based Access Control (RBAC)**:
  - **System Admin**: Full system access and workspace management
  - **Admin Users**: Workspace-level administration
  - **Regular Users**: Fleet operations and management
  - **Drivers**: Driver portal with shift management and profile access
- **Secure Token Management**: JWT-based authentication with automatic refresh
- **Password Recovery**: Forgot password and reset password flows

#### **3. User Management**
- Admin user management with granular permissions
- Regular user management with role assignment
- Workspace management and user invitations
- Profile management for all user types

#### **4. Multi-Language Support**
- **Internationalization (i18n)** with `next-translate`
- **Supported Languages**:
  - English (`en`)
  - Simplified Chinese (`zh-cn`)
  - Traditional Chinese (Hong Kong) (`zh-hk`)
- Dynamic locale switching with persistent preferences

#### **5. Data Visualization & Analytics**
- **Interactive Dashboards**: Fleet performance metrics and KPIs
- **Charts**: Recharts-based visualizations
- **Calendar Views**: Shift scheduling and availability
- **Real-time Data**: Live updates for shift and vehicle status

---

## 🏗️ Architecture

### **Tech Stack**

#### **Frontend Framework**
- **Next.js 14.2.13**: React framework with SSR, SSG, and API routes
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Type-safe development

#### **State Management & Data Fetching**
- **React Context API**: Global state management
  - `AuthContext`: Authentication state and user sessions
  - `UserContext`: Current user profile and permissions
  - `WorkspaceContext`: Multi-tenant workspace data
  - `ThemeContext`: Dark/light theme preferences
  - `LocaleContext`: Internationalization and language switching
- **Axios**: HTTP client with interceptors for authentication and error handling
- **Axios Retry**: Automatic retry logic for failed requests

#### **UI Components**
- **Radix UI**: Accessible, unstyled component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built, customizable components
- **Lucide React**: Icon library
- **Sonner**: Toast notifications
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation

#### **Data Display**
- **Recharts**: Chart and graph library
- **React Grid System**: Responsive grid layout
- **React Quill**: Rich text editor for notes and documentation
- **XLSX**: Excel file import/export

#### **Styling**
- **Tailwind CSS**: Custom theme with CSS variables
- **CSS Modules**: Scoped styling for specific components
- **Theme Toggle**: Dark/light mode with `next-themes`

---

## 🚦 Getting Started

### **Prerequisites**
- **Node.js**: v18 or higher
- **npm**: v8 or higher (or yarn/pnpm)
- **Docker** (optional): For containerized development

---

### **1. Local Development (Node.js)**

#### **Install Dependencies**
```bash
npm install
```

#### **Configure Environment**
Environment variables are already set in `.env.local` (Note: In production, use environment variables instead of committing this file):

```env
# Development mode
NODE_ENV=development

# Backend API URL (adjust to your backend)
NEXT_PUBLIC_API_HOST=http://localhost:5002/v1

# FontAwesome Kit URL (optional)
NEXT_PUBLIC_FA_KIT_URL=

# System mode
NEXT_PUBLIC_SYSTEM_MODE=development
```

#### **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

#### **Mock Data Mode**
The application currently uses mock data for demonstration. No backend is required to run the application.

**Demo Credentials:**
- **Admin Login**: Any email/password combination will work
- **Driver Login**: Any email/password combination will work

After login, you'll be redirected to the appropriate dashboard based on the role selected.

---

### **2. Docker Development**

#### **Quick Start (Frontend Only)**
```bash
npm run docker:dev
# or
docker-compose up --build
```

#### **Full Stack (Frontend + Postgres + Redis + Nginx)**
```bash
npm run docker:dev:full
# or
docker-compose -f docker-compose.dev.yml up --build
```

#### **Docker Helper Script**
```bash
# Make executable (first time only)
chmod +x dev.sh

# Start frontend only
./dev.sh start

# Start full stack
./dev.sh start-full

# Stop all containers
./dev.sh stop

# Clean volumes and containers
./dev.sh clean

# Shell into frontend container
./dev.sh shell
```

See [DOCKER_DEV.md](./DOCKER_DEV.md) for detailed Docker setup and troubleshooting.

---

## 🎯 User Journey

### **1. Authentication**
- Navigate to the login page
- Choose between Admin Login or Driver Login
- Use any credentials (mock mode)

### **2. Admin/Fleet Manager Dashboard**
After logging in as admin/user:
- View fleet overview with statistics
- See recent shifts and top performers
- Access quick actions to add vehicles, drivers, or schedule shifts

### **3. Fleet Management**
- **Vehicles**: Add, edit, view, and delete vehicles
- **Drivers**: Manage driver profiles and licenses
- **Shifts**: Schedule and track driver shifts
- **Maintenance**: Log and track vehicle maintenance

### **4. Driver Portal**
After logging in as driver:
- View personal dashboard with earnings and shifts
- Check upcoming shifts
- Update profile and documents
- View performance statistics

### **5. Reports & Analytics**
- Generate various reports
- View performance metrics
- Export data

---

## 📚 Project Structure

```
wx-fmgt-frontend/
├── apis/                           # API layer with mock data
├── components/                     # Reusable UI components
├── containers/                     # Feature-specific components
├── contexts/                       # React Context providers
├── pages/                          # Next.js pages (file-based routing)
├── locales/                        # i18n translation files
├── configs/                        # Application configuration
├── lib/                            # Utility libraries
├── styles/                         # Global styles
├── public/                         # Static assets
└── Docker files                    # Docker configuration
```

---

## 🔧 Configuration

### **Environment Variables**
- `NEXT_PUBLIC_API_HOST`: Backend API URL
- `NEXT_PUBLIC_SYSTEM_MODE`: System mode (development/production)
- `NODE_ENV`: Node environment

### **Mock Data**
Mock data is located in `apis/mock-data.ts`. Modify this file to customize the demo data.

---

## 🎨 Customization

### **Theme**
Edit `styles/globals.css` and `tailwind.config.ts` to customize colors and styling.

### **Translations**
Add or modify translations in the `locales/` directory:
- `locales/en/` - English
- `locales/zh-cn/` - Simplified Chinese
- `locales/zh-hk/` - Traditional Chinese (Hong Kong)

---

## 🐛 Troubleshooting

### **Port Already in Use**
If port 3000 is occupied:
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### **Dependencies Issues**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### **Build Errors**
```bash
# Clean Next.js cache
rm -rf .next
npm run build
```

---

## 📦 Build & Deployment

### **Production Build**
```bash
npm run build
npm start
```

### **Docker Production**
```bash
docker build -t webxense-fleet-frontend .
docker run -p 3000:3000 webxense-fleet-frontend
```

---

## 📄 License

This project is private and proprietary.

---

## 👥 Support

For questions or issues, please contact the project maintainers.

---

**Built with ❤️ using Next.js, React, and TypeScript**

