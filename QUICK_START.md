# Quick Start Guide

Welcome to the Webxense Fleet Management Frontend! This guide will help you get started quickly.

## Installation & Setup (3 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be running at **http://localhost:3000**

## Demo Login

The application uses **mock data**, so no backend is required!

### Admin/Fleet Manager Login
1. Go to: http://localhost:3000/auth/admin/login
2. Enter any email (e.g., `admin@example.com`)
3. Enter any password (e.g., `password`)
4. Click "Sign In"

### Driver Portal Login
1. Go to: http://localhost:3000/auth/driver-portal/login
2. Enter any email (e.g., `driver@example.com`)
3. Enter any password (e.g., `password`)
4. Click "Sign In"

## User Journey Demo

### As Admin/Fleet Manager

1. **Dashboard** (`/app/dashboard`)
   - View fleet statistics (vehicles, drivers, shifts)
   - See today's shifts and revenue
   - Check top performing drivers
   - Access quick actions

2. **Vehicles** (`/app/vehicles`)
   - View all vehicles in a table
   - Click "Add Vehicle" to create a new vehicle
   - Edit or delete existing vehicles
   - Search vehicles by name, plate number, or make

3. **Drivers** (`/app/drivers`)
   - Manage driver profiles
   - Add new drivers with license information
   - View driver ratings and performance
   - Update driver status

4. **Shifts** (`/app/shifts`)
   - Schedule new shifts
   - Assign drivers to vehicles
   - Track shift status (scheduled, in progress, completed)
   - Record revenue and expenses

5. **Maintenance** (`/app/maintenance`)
   - Log maintenance records
   - Track service history
   - Schedule upcoming maintenance
   - Monitor costs and mileage

6. **Reports** (`/app/reports`)
   - Access various report types
   - Download reports (placeholder)
   - View fleet analytics

### As Driver

1. **Driver Dashboard** (`/portal/dashboard`)
   - View personal statistics (earnings, shifts, rating)
   - See today's schedule
   - Check upcoming shifts
   - View performance overview

2. **My Shifts** (`/portal/shifts`)
   - View all assigned shifts
   - Check shift history
   - See earnings per shift

3. **Profile** (`/portal/profile`)
   - Update personal information
   - View license details
   - Check performance stats

4. **Documents** (`/portal/documents`)
   - Manage driving documents
   - View document status and expiry
   - Upload new documents (placeholder)

## Key Features to Try

### 1. Dark Mode
- Click the moon/sun icon in the top right
- Theme preference is saved

### 2. CRUD Operations
- Add a new vehicle: `/app/vehicles` → Click "Add Vehicle"
- Edit a driver: `/app/drivers` → Click edit icon
- Schedule a shift: `/app/shifts` → Click "Schedule Shift"
- Log maintenance: `/app/maintenance` → Click "Log Maintenance"

### 3. Search & Filter
- Use the search bar on any list page
- Search works across multiple fields (name, email, plate number, etc.)

### 4. Responsive Design
- Resize your browser to see mobile layout
- Sidebar collapses on mobile with hamburger menu
- Tables adapt to smaller screens

### 5. Multi-Language Support (i18n)
- Translation files are in `locales/` directory
- Currently supports: English, Simplified Chinese, Traditional Chinese (HK)
- Language switching can be implemented in the UI

## Mock Data

All data is stored in `apis/mock-data.ts`. You can:
- Edit existing data
- Add more mock records
- Change statistics on the dashboard

Changes are **in-memory only** and will reset when you refresh the page.

## Project Structure Overview

```
wx-fmgt-frontend/
├── pages/                  # Next.js pages (routes)
│   ├── auth/              # Authentication pages
│   ├── app/               # Fleet management pages
│   └── portal/            # Driver portal pages
├── components/            # Reusable UI components
├── containers/            # Layouts for different roles
├── contexts/              # React Context (Auth, Theme, etc.)
├── apis/                  # Mock API and data
├── lib/                   # Utilities
└── locales/               # Translations
```

## Next Steps

1. **Explore the Application**
   - Try all the features mentioned above
   - Test different user roles
   - Add/edit/delete data

2. **Customize Mock Data**
   - Edit `apis/mock-data.ts`
   - Add more vehicles, drivers, or shifts
   - Modify dashboard statistics

3. **Connect to Real Backend**
   - Update `NEXT_PUBLIC_API_HOST` in environment
   - Replace mock API calls with real endpoints
   - Implement proper authentication

4. **Deploy**
   - Run `npm run build` for production
   - Deploy to Vercel, Netlify, or your preferred platform
   - Or use Docker: `docker build -t fleet-frontend .`

## Common Tasks

### Add a New Page
```bash
# Create a new file in pages/app/
touch pages/app/my-new-page.tsx
```

### Add a New Component
```bash
# Create in components directory
mkdir components/my-component
touch components/my-component/index.tsx
```

### Update Translations
```bash
# Edit translation files
vi locales/en/common.json
vi locales/zh-cn/common.json
```

## Troubleshooting

### Port 3000 is in use
```bash
# Use a different port
PORT=3001 npm run dev
```

### Dependencies not installing
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Page not found
- Check the URL matches a file in `pages/`
- Ensure file extensions are `.tsx`
- Next.js uses file-based routing

## Support

For questions or issues:
1. Check the main README.md
2. Review DOCKER_DEV.md for Docker setup
3. Contact project maintainers

---

**Enjoy exploring the Fleet Management System!** 🚗

