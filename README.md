# Sales Dashboard - Real-Time KPI Analytics Platform

A comprehensive React + Next.js dashboard for real-time sales and inventory analytics with dynamic KPI calculations from uploaded data documents.

## 🚀 Overview

This dashboard transforms uploaded sales data (CSV/JSON) into actionable business insights through real-time KPI calculations. Built with modern web technologies, it provides instant visualization of sales performance, inventory management, and customer analytics.

## ✨ Key Features

### 📊 **Real-Time KPI Calculations**
- **Sales Performance**: Revenue growth, customer acquisition, conversion rates
- **Inventory Analytics**: Stock levels, turnover ratios, reorder alerts
- **Customer Insights**: Retention rates, order patterns, top customers
- **Regional Analysis**: Performance by location and product category

### 📈 **Dynamic Dashboard Components**
- **Dashboard Overview**: Key metrics, recent uploads, AI-generated insights
- **Sales Performance**: Customer metrics, sales rep performance, monthly trends
- **Inventory Analytics**: Stock management across 3 specialized tabs
  - Overview: Stock values, SKU counts, category distribution
  - Stock Movement: Items sold/received, turnover ratios, reorder alerts
  - Warehouse Efficiency: Utilization rates, stock age, write-offs

### 🔄 **Smart Data Processing**
- **File Upload**: Drag-and-drop CSV/JSON support with progress tracking
- **Auto-Parsing**: Intelligent field mapping and data validation
- **Real-Time Updates**: Instant dashboard refresh on new data uploads
- **Error Handling**: Comprehensive validation and user feedback

## 🛠 Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts library
- **State Management**: React hooks with singleton data service
- **File Processing**: Browser-based CSV/JSON parsing

## 📋 KPI Calculation System

### Sales KPIs
```typescript
// Revenue Growth
revenueGrowth = ((currentRevenue - previousRevenue) / previousRevenue) * 100

// Customer Acquisition per Rep
newCustomers = customers WHERE joinDate >= currentPeriodStart

// Conversion Rate per Rep
conversionRate = (totalCustomers / totalLeads) * 100
```

### Inventory KPIs (Based on KPI Dictionary)
```typescript
// Total Stock Value
totalStockValue = SUM(stockQuantity × unitCost)

// Inventory Turnover Ratio
turnoverRatio = costOfGoodsSold / averageInventoryValue

// Days of Inventory Remaining
daysRemaining = totalStockQuantity / averageDailySales

// Warehouse Utilization Rate
utilizationRate = (usedCapacity / totalCapacity) × 100
```

## 🏗 Architecture

### Data Flow
1. **File Upload** → Enhanced file upload component with validation
2. **Data Processing** → CSV/JSON parsing with field mapping
3. **KPI Calculation** → Real-time calculations using business formulas
4. **UI Updates** → Reactive components with subscription pattern
5. **Visualization** → Charts, tables, and metric cards

### Component Structure
```
components/
├── ui/
│   ├── dashboard-overview.tsx      # Main dashboard with metrics
│   ├── sales-performance.tsx       # Sales analytics and charts
│   ├── inventory-analytics.tsx     # 3-tab inventory management
│   └── enhanced-file-upload.tsx    # File upload with progress
├── charts/
│   ├── line-chart.tsx             # Reusable line charts
│   ├── bar-chart.tsx              # Reusable bar charts
│   └── area-chart.tsx             # Reusable area charts
lib/
├── kpi-calculator.ts              # Business logic for KPI calculations
└── data-service.ts                # Data management and subscriptions
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd sales-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup
Create `.env.local` file:
```env
# Add any API keys or configuration here
NEXT_PUBLIC_API_URL=your-api-endpoint
```

## 🔌 Integration Guide for Engineers

### Frontend Integration

#### 1. Data Service Integration
```typescript
import { DataService } from '@/lib/data-service';

// Get singleton instance
const dataService = DataService.getInstance();

// Subscribe to KPI updates
const unsubscribe = dataService.subscribe((kpis) => {
  // Handle real-time KPI updates
  console.log('New KPIs:', kpis);
});

// Upload data programmatically
await dataService.uploadFile(file);
```

#### 2. Component Integration
```typescript
import { DashboardOverview, InventoryAnalytics } from '@/components/ui';

// Use components with optional data props
<DashboardOverview data={customData} />
<InventoryAnalytics activeTab="movement" />
```

#### 3. Custom KPI Calculations
```typescript
import { KPICalculator, SalesRecord, InventoryRecord } from '@/lib/kpi-calculator';

// Create calculator with your data
const calculator = new KPICalculator(
  salesData,      // SalesRecord[]
  previousData,   // SalesRecord[]
  inventoryData,  // InventoryRecord[]
  warehouseData   // WarehouseInfo[]
);

// Get all calculated KPIs
const kpis = calculator.calculateAllKPIs();
```

### Backend Integration

#### Expected Data Formats

**Sales Data (CSV/JSON)**
```json
{
  "saleId": "SALE001",
  "customerId": "CUST001", 
  "employeeId": "EMP001",
  "productId": "PROD001",
  "productName": "Wireless Earbuds",
  "productCategory": "Electronics",
  "region": "North America",
  "unitsSold": 2,
  "productPrice": 99.99,
  "discount": 10.00,
  "cost": 45.00,
  "saleDate": "2024-01-15",
  "customerJoinDate": "2023-12-01"
}
```

**Inventory Data Structure**
```typescript
interface InventoryRecord {
  productId: string;
  productName: string;
  productCategory: string;
  warehouseId: string;
  warehouseName: string;
  currentStock: number;
  unitCost: number;
  minimumThreshold: number;
  reorderPoint: number;
  quantitySold: number;
  quantityReceived: number;
  receivedDate: string;
  stockAge: number;
  openingStock: number;
  closingStock: number;
  writeOffQuantity: number;
  writeOffReason: string;
  lastSaleDate: string;
}
```

#### API Endpoints (Recommended)
```typescript
// Recommended backend endpoints for full integration
POST /api/sales/upload          // File upload endpoint
GET  /api/sales/kpis           // Get current KPIs
GET  /api/inventory/current    // Get inventory data
POST /api/inventory/update     // Update inventory
GET  /api/analytics/insights   // Get AI insights
```

### Landing Page Integration

#### Embed Dashboard Components
```typescript
// For marketing/landing pages
import { DashboardOverview } from '@/components/ui/dashboard-overview';

// Show demo with sample data
<DashboardOverview data={demoData} />
```

#### Iframe Integration
```html
<!-- Embed full dashboard -->
<iframe 
  src="https://your-dashboard.com/embed" 
  width="100%" 
  height="800px"
  frameborder="0">
</iframe>
```

## 📊 Sample Data

The dashboard includes comprehensive sample data generation:
- **25 realistic products** across 5 categories
- **3 warehouse locations** with capacity tracking
- **Monthly sales trends** with seasonal variations
- **Customer data** with acquisition dates
- **Inventory movements** with age tracking

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live data refresh without page reload
- **Interactive Charts**: Hover tooltips and clickable elements
- **Status Indicators**: Color-coded alerts and badges
- **Progress Tracking**: Upload progress and processing status
- **Error Handling**: User-friendly error messages and recovery

## 🔧 Customization

### Adding New KPIs
1. Extend `KPIResults` interface in `kpi-calculator.ts`
2. Add calculation method to `KPICalculator` class
3. Update dashboard components to display new metrics

### Custom Chart Types
1. Create new chart component in `components/charts/`
2. Use Recharts library for consistency
3. Follow existing color scheme and styling

### Styling Customization
- Modify `tailwind.config.js` for theme changes
- Update color variables in CSS files
- Customize component styles in individual files

## 🚦 Development Workflow

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 📝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request



---


