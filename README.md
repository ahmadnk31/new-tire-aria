# TyreMax - Tire Store Management System

A comprehensive tire store management system built with React, TypeScript, and Node.js. This application provides both a customer-facing store and an admin dashboard for managing tire inventory, orders, and analytics.

## 🚀 Features

### Customer Store
- **Product Catalog**: Browse tire products with detailed specifications
- **Advanced Search & Filtering**: Filter by brand, size, price, and features
- **Product Categories**: Organized by vehicle type and season
- **Shopping Cart**: Add products to cart and manage quantities
- **Responsive Design**: Optimized for desktop and mobile devices

### Admin Dashboard
- **Inventory Management**: Add, edit, and delete tire products
- **Order Management**: Track and process customer orders
- **Analytics & Reporting**: Sales statistics and performance metrics
- **Low Stock Alerts**: Automatic notifications for inventory management
- **Product Management**: Comprehensive product editing with specifications

### Technical Features
- **RESTful API**: Well-structured backend API with proper error handling
- **Real-time Updates**: Live data synchronization between frontend and backend
- **Modern UI/UX**: Clean, professional interface using Shadcn/UI components
- **Type Safety**: Full TypeScript implementation for better code quality
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/UI** for component library
- **React Router** for navigation
- **React Query** for data fetching and caching
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **CORS** enabled for cross-origin requests
- **Helmet** for security headers
- **Morgan** for logging
- **dotenv** for environment configuration

## 📦 Project Structure

```
tire/
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── store/       # Store-related components
│   │   │   ├── dashboard/   # Admin dashboard components
│   │   │   └── ui/          # Base UI components (Shadcn)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utilities and API client
│   │   ├── pages/           # Page components
│   │   └── assets/          # Static assets
│   ├── public/              # Public assets
│   └── package.json
│
└── backend/                 # Node.js Express API
    ├── routes/              # API routes
    │   ├── products.js      # Product CRUD operations
    │   ├── orders.js        # Order management
    │   └── dashboard.js     # Dashboard analytics
    ├── server.js            # Main server file
    ├── .env                 # Environment variables
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/tire-store.git
   cd tire-store
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up Environment Variables**

   Backend (`.env`):
   ```env
   NODE_ENV=development
   PORT=3001
   FRONTEND_URL=http://localhost:8080
   ```

   Frontend (`.env`):
   ```env
   VITE_API_URL=http://localhost:3001/api
   VITE_APP_NAME=TyreMax
   ```

5. **Start the Development Servers**

   Backend:
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:3001
   ```

   Frontend (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:8080
   ```

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products with filtering
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/featured/list` - Get featured products

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order
- `GET /api/orders/stats/summary` - Get order statistics

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview
- `GET /api/dashboard/recent-orders` - Get recent orders
- `GET /api/dashboard/low-stock` - Get low stock items
- `GET /api/dashboard/sales-data` - Get sales analytics
- `GET /api/dashboard/top-products` - Get top products
- `GET /api/dashboard/alerts` - Get system alerts

## 🎨 Design System

The application uses a carefully crafted design system with:

- **Primary Colors**: Automotive blue theme
- **Typography**: Clean, modern font hierarchy
- **Components**: Consistent UI components from Shadcn/UI
- **Spacing**: Systematic spacing scale
- **Responsive Breakpoints**: Mobile-first responsive design

## 📱 Screenshots

### Store Front
- Hero section with featured products
- Category browsing
- Product grid with filters
- Detailed product cards

### Admin Dashboard
- Overview with key metrics
- Product management interface
- Order tracking system
- Analytics and reporting

## 🔮 Future Enhancements

- **Database Integration**: Connect to PostgreSQL or MongoDB
- **User Authentication**: Login/signup functionality
- **Payment Processing**: Stripe integration
- **Email Notifications**: Order confirmations and updates
- **Advanced Analytics**: Detailed sales reporting
- **Inventory Tracking**: Real-time stock management
- **Customer Reviews**: Product rating system
- **Multi-language Support**: Internationalization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Development

### Available Scripts

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Code Style

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Conventional commits for git messages

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-username/tire-store/issues) page
2. Create a new issue with detailed description
3. Contact the development team

---

**Built with ❤️ by the TyreMax Team**
