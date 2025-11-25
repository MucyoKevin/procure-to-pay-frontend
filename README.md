# Procure-to-Pay Frontend

A modern procurement and purchase request management system built with React, Vite, and TailwindCSS.

## 🚀 Features

- **User Authentication & Registration** - Secure login/signup with role-based access control
- **Purchase Request Management** - Create, view, edit, and track purchase requests
- **Multi-Level Approval Workflow** - L1/L2 approvers review and approve requests
- **Receipt Management** - Finance team uploads and validates receipts
- **Role-Based Dashboards** - Staff, Approver, and Finance dashboards
- **Document Management** - Upload proforma invoices and receipts
- **Real-time Updates** - Auto-refresh data when navigating between pages

## 🌐 Live Application

**Public URL:** https://procure-to-pay-figp.onrender.com/

**Backend API:** https://procure-to-pay-figp.onrender.com/api/

## 👥 User Roles

- **Staff** - Create and manage purchase requests
- **Approver L1** - First-level approval authority
- **Approver L2** - Second-level approval authority  
- **Finance** - Upload receipts and manage payments

## 🛠️ Setup & Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd procure-to-pay-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional)
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=https://procure-to-pay-figp.onrender.com/api
   ```
   
   > If not specified, the app defaults to `https://procure-to-pay-figp.onrender.com/api`

4. **Run the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📝 Registration & Login

### Register a New Account

1. Navigate to `/register` or click "Register here" on the login page
2. Fill in the registration form:
   - **Username** (required)
   - **Email** (required)
   - **Password** (required, min 8 characters)
   - **Role** (required) - Choose from: Staff, Approver L1, Approver L2, Finance
   - **First/Last Name** (optional)
   - **Department** (optional)
3. Submit the form to create your account
4. After successful registration, you'll be redirected to the login page

### Sample Registration Payload
```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "securepassword123",
  "password_confirm": "securepassword123",
  "role": "staff",
  "first_name": "John",
  "last_name": "Doe",
  "department": "IT"
}
```


## 🔒 Authentication

- JWT token-based authentication
- Tokens stored in localStorage
- Automatic token refresh on navigation
- Protected routes based on user roles

## 🎨 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

## 📋 Available Routes

- `/login` - User login
- `/register` - New user registration
- `/dashboard/staff` - Staff dashboard
- `/dashboard/approver` - Approver dashboard
- `/dashboard/finance` - Finance dashboard
- `/requests` - List of purchase requests
- `/requests/new` - Create new request (Staff only)
- `/requests/:id` - View request details
- `/requests/:id/edit` - Edit request (Staff, draft only)
- `/requests/approval-queue` - Approval queue (Approvers only)
- `/receipts` - Receipt management (Finance only)

## 🔧 Development

- **Linting:** `npm run lint`
- **Hot Module Replacement (HMR)** enabled
- ESLint configured with React hooks rules

## 📄 License

This project is part of the Procure-to-Pay system.

---

**Note:** Make sure the backend API is running at `https://procure-to-pay-figp.onrender.com/api` or update the `VITE_API_BASE_URL` environment variable accordingly.
