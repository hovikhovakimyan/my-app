# SupplementStore - Dual-Interface Web Application

A modern, responsive web application for a supplement store featuring both a customer-facing storefront and an administrative provider portal. Built with Next.js, TypeScript, TailwindCSS, and shadcn/ui components.

## 🚀 Features

### Storefront Section
- **Homepage**: Hero section, best-selling products carousel, FAQ section with expandable questions
- **Products Page**: Grid layout with advanced filtering, searching, and sorting capabilities
- **Product Details**: Dynamic routing with comprehensive product information
- **Shopping Cart**: Add/remove products, cart summary, clear cart functionality
- **Checkout**: Complete shipping form with order summary

### Provider Portal Section
- **Orders Dashboard**: Paginated table with search and filtering capabilities
- **Order Details**: Comprehensive order information with status management
- **Real-time Updates**: Order status changes and customer information display

## 🛠️ Technical Stack

- **Framework**: Next.js 15 + TypeScript
- **UI Components**: shadcn/ui
- **Styling**: TailwindCSS
- **State Management**: React Context API
- **Data Persistence**: localStorage (for demo purposes)
- **Icons**: Lucide React
- **Responsive Design**: Mobile-first approach

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SupplementStore
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
my-app/
├── app/                          # Next.js app directory
│   ├── cart/                    # Shopping cart page
│   ├── checkout/                # Checkout page
│   ├── products/                # Products listing and details
│   │   └── [id]/               # Dynamic product pages
│   ├── provider/                # Provider portal
│   │   └── orders/             # Order management
│   │       └── [id]/           # Dynamic order detail pages
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with header/footer
│   └── page.tsx                # Homepage
├── components/                  # Reusable components
│   ├── ui/                     # shadcn/ui components
│   ├── Header.tsx              # Navigation header
│   └── Footer.tsx              # Site footer
├── lib/                        # Utility functions and data
│   ├── types.ts                # TypeScript interfaces
│   ├── data.ts                 # Dummy data and sample content
│   └── cart-context.tsx        # Shopping cart context
└── package.json                # Dependencies and scripts
```

## 🎯 Key Features Implementation

### 1. Advanced Product Filtering & Search
- Category-based filtering
- Price range selection
- Best sellers toggle
- Real-time search by product name/description
- Multiple sorting options (price, name, best seller status)

### 2. Shopping Cart Management
- Add products with single quantity limit
- Remove individual items
- Clear entire cart
- Real-time total calculation
- Cart persistence across page navigation

### 3. Checkout Process
- Comprehensive shipping form
- Order summary with tax and shipping calculations
- Free shipping threshold ($50+)
- Order storage for provider portal

### 4. Provider Portal
- Dashboard with order statistics
- Advanced order filtering and search
- Pagination for large order lists
- Real-time status updates
- Comprehensive order details view

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop computers (1024px+)
- Large screens (1280px+)

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface using shadcn/ui components
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Loading States**: Smooth transitions and loading indicators
- **Error Handling**: User-friendly error messages and fallbacks
- **Interactive Elements**: Hover effects, focus states, and animations

## 🗄️ Data Management

- **Sample Data**: Pre-populated with realistic supplement products
- **Local Storage**: Orders persist between sessions (demo purposes)
- **Real-time Updates**: Cart and order status updates without page refresh
- **Data Validation**: Form validation and error handling

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- **Self-hosted servers**

## 🔮 Future Enhancements

- User authentication and accounts
- Payment processing integration
- Inventory management system
- Customer reviews and ratings
- Advanced analytics dashboard
- Multi-language support
- Dark mode theme

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Note**: This is a demonstration application built for evaluation purposes. In a production environment, you would want to implement proper backend services, database integration, authentication, and security measures.
