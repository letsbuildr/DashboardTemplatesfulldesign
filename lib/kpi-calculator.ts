export interface SalesRecord {
  saleId: string;
  customerId: string;
  employeeId: string;
  productId: string;
  productName: string;
  productCategory: string;
  region: string;
  unitsSold: number;
  productPrice: number;
  discount: number;
  cost: number;
  saleDate: string;
  customerJoinDate?: string;
}

export interface InventoryRecord {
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
  stockAge: number; // days
  openingStock: number;
  closingStock: number;
  writeOffQuantity: number;
  writeOffReason: string;
  lastSaleDate: string;
}

export interface WarehouseInfo {
  warehouseId: string;
  warehouseName: string;
  totalCapacity: number;
  usedCapacity: number;
}

export interface KPIResults {
  overview: {
    totalRevenue: number;
    revenueGrowth: number;
    totalUnitsSold: number;
    totalOrders: number;
    monthlySales: Array<{ month: string; sales: number; target: number; achievement: number }>;
    topCustomers: Array<{ customerId: string; revenue: number }>;
    monthlyRevenue: Array<{ month: string; revenue: number }>;
  };
  salesRep: {
    totalCustomers: number;
    avgOrdersPerCustomer: number;
    conversionRatePerRep: Array<{ employeeId: string; rate: number }>;
    customerAcquisitionPerRep: Array<{ employeeId: string; newCustomers: number }>;
    topCustomers: Array<{ customerId: string; revenue: number }>;
    salesPerRep: Array<{ employeeId: string; sales: number }>;
  };
  productRegional: {
    revenuePerCategory: Array<{ category: string; revenue: number }>;
    profitPerProduct: Array<{ productId: string; profitPercent: number }>;
    monthlySalesPerRegion: Array<{ region: string; month: string; sales: number }>;
    profitPerRegion: Array<{ region: string; profitPercent: number }>;
  };
  inventory: {
    // Overview KPIs
    totalStockValue: number;
    totalSKUsInStock: number;
    outOfStockItems: number;
    lowStockItems: number;
    stockPerCategory: Array<{ category: string; quantity: number; value: number; color: string }>;
    monthlyStockValueTrend: Array<{ month: string; value: number }>;
    
    // Stock Movement KPIs
    totalItemsSold: number;
    itemsReceived: number;
    inventoryTurnoverRatio: number;
    reorderPointItems: number;
    daysOfInventoryRemaining: number;
    daysOfInventoryPerProduct: Array<{ productId: string; productName: string; daysLeft: number }>;
    topReplenishmentNeeds: Array<{ productId: string; productName: string; shortfall: number; priority: string }>;
    
    // Warehouse & Product Efficiency KPIs
    warehouseUtilizationRate: number;
    stocksByAge: Array<{ ageRange: string; quantity: number; percentage: number }>;
    stocksPerWarehouse: Array<{ warehouseId: string; warehouseName: string; quantity: number; utilization: number }>;
    averageInventoryPerProduct: Array<{ productId: string; productName: string; avgInventory: number }>;
    productWriteOffs: {
      totalCost: number;
      totalQuantity: number;
      byReason: Array<{ reason: string; quantity: number; cost: number }>;
    };
  };
}

export class KPICalculator {
  private data: SalesRecord[] = [];
  private previousPeriodData: SalesRecord[] = [];
  private inventoryData: InventoryRecord[] = [];
  private warehouseData: WarehouseInfo[] = [];

  constructor(
    currentData: SalesRecord[], 
    previousData: SalesRecord[] = [],
    inventoryData: InventoryRecord[] = [],
    warehouseData: WarehouseInfo[] = []
  ) {
    this.data = currentData;
    this.previousPeriodData = previousData;
    this.inventoryData = inventoryData;
    this.warehouseData = warehouseData;
  }

  // Overview KPIs
  calculateTotalRevenue(): number {
    return this.data.reduce((sum, record) => 
      sum + (record.unitsSold * record.productPrice - record.discount), 0
    );
  }

  calculateRevenueGrowth(): number {
    const currentRevenue = this.calculateTotalRevenue();
    const previousRevenue = this.previousPeriodData.reduce((sum, record) => 
      sum + (record.unitsSold * record.productPrice - record.discount), 0
    );
    
    if (previousRevenue === 0) return 0;
    return ((currentRevenue - previousRevenue) / previousRevenue) * 100;
  }

  calculateTotalUnitsSold(): number {
    return this.data.reduce((sum, record) => sum + record.unitsSold, 0);
  }

  calculateTotalOrders(): number {
    return new Set(this.data.map(record => record.saleId)).size;
  }

  calculateMonthlySales(targets: { [month: string]: number } = {}): Array<{ month: string; sales: number; target: number; achievement: number }> {
    const monthlyData = this.data.reduce((acc, record) => {
      const month = new Date(record.saleDate).toLocaleString('default', { month: 'short' });
      const revenue = record.unitsSold * record.productPrice - record.discount;
      
      if (!acc[month]) acc[month] = 0;
      acc[month] += revenue;
      return acc;
    }, {} as { [month: string]: number });

    return Object.entries(monthlyData).map(([month, sales]) => {
      const target = targets[month] || sales * 1.1;
      return {
        month,
        sales,
        target,
        achievement: (sales / target) * 100
      };
    });
  }

  calculateTopCustomers(limit: number = 5): Array<{ customerId: string; revenue: number }> {
    const customerRevenue = this.data.reduce((acc, record) => {
      const revenue = record.unitsSold * record.productPrice - record.discount;
      if (!acc[record.customerId]) acc[record.customerId] = 0;
      acc[record.customerId] += revenue;
      return acc;
    }, {} as { [customerId: string]: number });

    return Object.entries(customerRevenue)
      .map(([customerId, revenue]) => ({ customerId, revenue }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, limit);
  }

  calculateMonthlyRevenue(): Array<{ month: string; revenue: number }> {
    const monthlyData = this.data.reduce((acc, record) => {
      const month = new Date(record.saleDate).toLocaleString('default', { month: 'short' });
      const revenue = record.unitsSold * record.productPrice - record.discount;
      
      if (!acc[month]) acc[month] = 0;
      acc[month] += revenue;
      return acc;
    }, {} as { [month: string]: number });

    return Object.entries(monthlyData).map(([month, revenue]) => ({ month, revenue }));
  }

  // Sales Rep KPIs
  calculateTotalCustomers(): number {
    return new Set(this.data.map(record => record.customerId)).size;
  }

  calculateAvgOrdersPerCustomer(): number {
    const totalOrders = this.calculateTotalOrders();
    const totalCustomers = this.calculateTotalCustomers();
    return totalCustomers > 0 ? totalOrders / totalCustomers : 0;
  }

  calculateConversionRatePerRep(): Array<{ employeeId: string; rate: number }> {
    const repCustomers = this.data.reduce((acc, record) => {
      if (!acc[record.employeeId]) acc[record.employeeId] = new Set();
      acc[record.employeeId].add(record.customerId);
      return acc;
    }, {} as { [employeeId: string]: Set<string> });

    return Object.entries(repCustomers).map(([employeeId, customers]) => ({
      employeeId,
      rate: customers.size * 0.3
    }));
  }

  calculateCustomerAcquisitionPerRep(): Array<{ employeeId: string; newCustomers: number }> {
    const currentPeriodStart = new Date();
    currentPeriodStart.setMonth(currentPeriodStart.getMonth() - 1);

    const newCustomers = this.data.filter(record => {
      const joinDate = record.customerJoinDate ? new Date(record.customerJoinDate) : new Date(record.saleDate);
      return joinDate >= currentPeriodStart;
    });

    const repNewCustomers = newCustomers.reduce((acc, record) => {
      if (!acc[record.employeeId]) acc[record.employeeId] = new Set();
      acc[record.employeeId].add(record.customerId);
      return acc;
    }, {} as { [employeeId: string]: Set<string> });

    return Object.entries(repNewCustomers).map(([employeeId, customers]) => ({
      employeeId,
      newCustomers: customers.size
    }));
  }

  calculateSalesPerRep(): Array<{ employeeId: string; sales: number }> {
    const repSales = this.data.reduce((acc, record) => {
      const revenue = record.unitsSold * record.productPrice - record.discount;
      if (!acc[record.employeeId]) acc[record.employeeId] = 0;
      acc[record.employeeId] += revenue;
      return acc;
    }, {} as { [employeeId: string]: number });

    return Object.entries(repSales).map(([employeeId, sales]) => ({ employeeId, sales }));
  }

  // Product & Regional KPIs
  calculateRevenuePerCategory(): Array<{ category: string; revenue: number }> {
    const categoryRevenue = this.data.reduce((acc, record) => {
      const revenue = record.unitsSold * record.productPrice - record.discount;
      if (!acc[record.productCategory]) acc[record.productCategory] = 0;
      acc[record.productCategory] += revenue;
      return acc;
    }, {} as { [category: string]: number });

    return Object.entries(categoryRevenue).map(([category, revenue]) => ({ category, revenue }));
  }

  calculateProfitPerProduct(): Array<{ productId: string; profitPercent: number }> {
    const productMetrics = this.data.reduce((acc, record) => {
      const revenue = record.unitsSold * record.productPrice - record.discount;
      const cost = record.unitsSold * record.cost;
      
      if (!acc[record.productId]) {
        acc[record.productId] = { revenue: 0, cost: 0 };
      }
      acc[record.productId].revenue += revenue;
      acc[record.productId].cost += cost;
      return acc;
    }, {} as { [productId: string]: { revenue: number; cost: number } });

    return Object.entries(productMetrics).map(([productId, metrics]) => ({
      productId,
      profitPercent: metrics.revenue > 0 ? ((metrics.revenue - metrics.cost) / metrics.revenue) * 100 : 0
    }));
  }

  calculateMonthlySalesPerRegion(): Array<{ region: string; month: string; sales: number }> {
    const regionMonthSales = this.data.reduce((acc, record) => {
      const month = new Date(record.saleDate).toLocaleString('default', { month: 'short' });
      const revenue = record.unitsSold * record.productPrice - record.discount;
      const key = `${record.region}-${month}`;
      
      if (!acc[key]) acc[key] = { region: record.region, month, sales: 0 };
      acc[key].sales += revenue;
      return acc;
    }, {} as { [key: string]: { region: string; month: string; sales: number } });

    return Object.values(regionMonthSales);
  }

  calculateProfitPerRegion(): Array<{ region: string; profitPercent: number }> {
    const regionMetrics = this.data.reduce((acc, record) => {
      const revenue = record.unitsSold * record.productPrice - record.discount;
      const cost = record.unitsSold * record.cost;
      
      if (!acc[record.region]) {
        acc[record.region] = { revenue: 0, cost: 0 };
      }
      acc[record.region].revenue += revenue;
      acc[record.region].cost += cost;
      return acc;
    }, {} as { [region: string]: { revenue: number; cost: number } });

    return Object.entries(regionMetrics).map(([region, metrics]) => ({
      region,
      profitPercent: metrics.revenue > 0 ? ((metrics.revenue - metrics.cost) / metrics.revenue) * 100 : 0
    }));
  }

  // INVENTORY KPIs - Following KPI Dictionary formulas

  // Page 1: Overview KPIs
  calculateTotalStockValue(): number {
    // Total Stock Value = SUM(Stock Quantity × Unit Cost)
    return this.inventoryData.reduce((sum, item) => 
      sum + (item.currentStock * item.unitCost), 0
    );
  }

  calculateTotalSKUsInStock(): number {
    // Total SKUs in Stock = SUM(Current Stock of all Products)
    return this.inventoryData.filter(item => item.currentStock > 0).length;
  }

  calculateOutOfStockItems(): number {
    // Out of Stock Products = Products WHERE Stock Quantity = 0
    return this.inventoryData.filter(item => item.currentStock === 0).length;
  }

  calculateLowStockItems(): number {
    // Low Stock Items = Products WHERE Stock Quantity < Minimum Threshold
    return this.inventoryData.filter(item => 
      item.currentStock > 0 && item.currentStock < item.minimumThreshold
    ).length;
  }

  calculateStockPerCategory(): Array<{ category: string; quantity: number; value: number; color: string }> {
    // Total Stocks by Category = SUM(Stock Quantity per Product Category)
    const colors = ['#00B4D8', '#FEBC2F', '#FF5F57', '#34A853', '#996CDB'];
    const categoryData = this.inventoryData.reduce((acc, item) => {
      if (!acc[item.productCategory]) {
        acc[item.productCategory] = { quantity: 0, value: 0 };
      }
      acc[item.productCategory].quantity += item.currentStock;
      acc[item.productCategory].value += item.currentStock * item.unitCost;
      return acc;
    }, {} as { [category: string]: { quantity: number; value: number } });

    return Object.entries(categoryData).map(([category, data], index) => ({
      category,
      quantity: data.quantity,
      value: data.value,
      color: colors[index % colors.length]
    }));
  }

  calculateMonthlyStockValueTrend(): Array<{ month: string; value: number }> {
    // Monthly Stock Value Trend = SUM(Stock Quantity × Unit Cost per Month)
    // Simulated monthly trend based on current stock value
    const currentValue = this.calculateTotalStockValue();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    return months.map((month, index) => ({
      month,
      value: Math.round(currentValue * (0.8 + (index * 0.04))) // Simulated growth trend
    }));
  }

  // Page 2: Stock Movement KPIs
  calculateTotalItemsSold(): number {
    // Total Items Sold (Past Month) = SUM(Quantity Sold WHERE Sale Date is in Last Month)
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    return this.inventoryData.reduce((sum, item) => {
      const lastSaleDate = new Date(item.lastSaleDate);
      return lastSaleDate >= lastMonth ? sum + item.quantitySold : sum;
    }, 0);
  }

  calculateItemsReceived(): number {
    // Items Received (Past Month) = SUM(Quantity Received WHERE Received Date is in Last Month)
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    return this.inventoryData.reduce((sum, item) => {
      const receivedDate = new Date(item.receivedDate);
      return receivedDate >= lastMonth ? sum + item.quantityReceived : sum;
    }, 0);
  }

  calculateInventoryTurnoverRatio(): number {
    // Inventory Turnover Ratio = Cost of Goods Sold / Average Inventory Value
    // Average Inventory Value = (Opening + Closing Inventory) / 2
    const costOfGoodsSold = this.inventoryData.reduce((sum, item) => 
      sum + (item.quantitySold * item.unitCost), 0
    );
    
    const averageInventoryValue = this.inventoryData.reduce((sum, item) => 
      sum + ((item.openingStock + item.closingStock) / 2 * item.unitCost), 0
    );
    
    return averageInventoryValue > 0 ? costOfGoodsSold / averageInventoryValue : 0;
  }

  calculateReorderPointItems(): number {
    // Reorder Point Items = Products WHERE Stock Quantity < Reorder Point
    return this.inventoryData.filter(item => 
      item.currentStock < item.reorderPoint
    ).length;
  }

  calculateDaysOfInventoryRemaining(): number {
    // Days of Inventory Remaining = Total Stock Quantity / Average Daily Sales
    const totalStock = this.inventoryData.reduce((sum, item) => sum + item.currentStock, 0);
    const totalSales = this.inventoryData.reduce((sum, item) => sum + item.quantitySold, 0);
    const averageDailySales = totalSales / 30; // Assuming 30 days
    
    return averageDailySales > 0 ? totalStock / averageDailySales : 0;
  }

  calculateDaysOfInventoryPerProduct(): Array<{ productId: string; productName: string; daysLeft: number }> {
    // Days of Inventory per Product = Product Stock Quantity / Avg Daily Sales per Product
    return this.inventoryData.map(item => {
      const avgDailySales = item.quantitySold / 30; // Assuming 30 days
      const daysLeft = avgDailySales > 0 ? item.currentStock / avgDailySales : 0;
      
      return {
        productId: item.productId,
        productName: item.productName,
        daysLeft: Math.round(daysLeft)
      };
    });
  }

  calculateTopReplenishmentNeeds(): Array<{ productId: string; productName: string; shortfall: number; priority: string }> {
    // Top Replenishment Needs = Reorder Point - Stock Quantity (Sort by largest difference)
    return this.inventoryData
      .filter(item => item.currentStock < item.reorderPoint)
      .map(item => ({
        productId: item.productId,
        productName: item.productName,
        shortfall: item.reorderPoint - item.currentStock,
        priority: item.currentStock === 0 ? 'Critical' : 
                 item.currentStock < item.minimumThreshold ? 'High' : 'Medium'
      }))
      .sort((a, b) => b.shortfall - a.shortfall);
  }

  // Page 3: Warehouse & Product Efficiency KPIs
  calculateWarehouseUtilizationRate(): number {
    // Warehouse Utilization Rate = (Used Capacity / Total Capacity) × 100
    const totalCapacity = this.warehouseData.reduce((sum, wh) => sum + wh.totalCapacity, 0);
    const usedCapacity = this.warehouseData.reduce((sum, wh) => sum + wh.usedCapacity, 0);
    
    return totalCapacity > 0 ? (usedCapacity / totalCapacity) * 100 : 0;
  }

  calculateStocksByAge(): Array<{ ageRange: string; quantity: number; percentage: number }> {
    // Total Stocks per Age Category = SUM(Stock Quantity WHERE Age in Days falls into ranges)
    const ageRanges = [
      { range: '0-30 days', min: 0, max: 30 },
      { range: '31-60 days', min: 31, max: 60 },
      { range: '61-90 days', min: 61, max: 90 },
      { range: '90+ days', min: 91, max: Infinity }
    ];
    
    const totalStock = this.inventoryData.reduce((sum, item) => sum + item.currentStock, 0);
    
    return ageRanges.map(({ range, min, max }) => {
      const quantity = this.inventoryData
        .filter(item => item.stockAge >= min && item.stockAge <= max)
        .reduce((sum, item) => sum + item.currentStock, 0);
      
      return {
        ageRange: range,
        quantity,
        percentage: totalStock > 0 ? (quantity / totalStock) * 100 : 0
      };
    });
  }

  calculateStocksPerWarehouse(): Array<{ warehouseId: string; warehouseName: string; quantity: number; utilization: number }> {
    // Total Stocks per Warehouse
    const warehouseStocks = this.inventoryData.reduce((acc, item) => {
      if (!acc[item.warehouseId]) {
        acc[item.warehouseId] = { quantity: 0, name: item.warehouseName };
      }
      acc[item.warehouseId].quantity += item.currentStock;
      return acc;
    }, {} as { [warehouseId: string]: { quantity: number; name: string } });

    return Object.entries(warehouseStocks).map(([warehouseId, data]) => {
      const warehouse = this.warehouseData.find(wh => wh.warehouseId === warehouseId);
      const utilization = warehouse ? (warehouse.usedCapacity / warehouse.totalCapacity) * 100 : 0;
      
      return {
        warehouseId,
        warehouseName: data.name,
        quantity: data.quantity,
        utilization
      };
    });
  }

  calculateAverageInventoryPerProduct(): Array<{ productId: string; productName: string; avgInventory: number }> {
    // Average Inventory per Product = (Opening Stock + Closing Stock) ÷ 2
    return this.inventoryData.map(item => ({
      productId: item.productId,
      productName: item.productName,
      avgInventory: (item.openingStock + item.closingStock) / 2
    }));
  }

  calculateProductWriteOffs(): { totalCost: number; totalQuantity: number; byReason: Array<{ reason: string; quantity: number; cost: number }> } {
    // Product Write-Offs = Write-Off Quantity × Unit Cost
    const totalQuantity = this.inventoryData.reduce((sum, item) => sum + item.writeOffQuantity, 0);
    const totalCost = this.inventoryData.reduce((sum, item) => sum + (item.writeOffQuantity * item.unitCost), 0);
    
    const reasonData = this.inventoryData.reduce((acc, item) => {
      if (item.writeOffQuantity > 0) {
        const reason = item.writeOffReason || 'Unknown';
        if (!acc[reason]) {
          acc[reason] = { quantity: 0, cost: 0 };
        }
        acc[reason].quantity += item.writeOffQuantity;
        acc[reason].cost += item.writeOffQuantity * item.unitCost;
      }
      return acc;
    }, {} as { [reason: string]: { quantity: number; cost: number } });

    const byReason = Object.entries(reasonData).map(([reason, data]) => ({
      reason,
      quantity: data.quantity,
      cost: data.cost
    }));

    return { totalCost, totalQuantity, byReason };
  }

  // Generate comprehensive inventory KPIs
  generateInventoryKPIs(): KPIResults['inventory'] {
    return {
      // Overview KPIs
      totalStockValue: this.calculateTotalStockValue(),
      totalSKUsInStock: this.calculateTotalSKUsInStock(),
      outOfStockItems: this.calculateOutOfStockItems(),
      lowStockItems: this.calculateLowStockItems(),
      stockPerCategory: this.calculateStockPerCategory(),
      monthlyStockValueTrend: this.calculateMonthlyStockValueTrend(),
      
      // Stock Movement KPIs
      totalItemsSold: this.calculateTotalItemsSold(),
      itemsReceived: this.calculateItemsReceived(),
      inventoryTurnoverRatio: this.calculateInventoryTurnoverRatio(),
      reorderPointItems: this.calculateReorderPointItems(),
      daysOfInventoryRemaining: this.calculateDaysOfInventoryRemaining(),
      daysOfInventoryPerProduct: this.calculateDaysOfInventoryPerProduct(),
      topReplenishmentNeeds: this.calculateTopReplenishmentNeeds(),
      
      // Warehouse & Product Efficiency KPIs
      warehouseUtilizationRate: this.calculateWarehouseUtilizationRate(),
      stocksByAge: this.calculateStocksByAge(),
      stocksPerWarehouse: this.calculateStocksPerWarehouse(),
      averageInventoryPerProduct: this.calculateAverageInventoryPerProduct(),
      productWriteOffs: this.calculateProductWriteOffs()
    };
  }

  // Main calculation method
  calculateAllKPIs(): KPIResults {
    return {
      overview: {
        totalRevenue: this.calculateTotalRevenue(),
        revenueGrowth: this.calculateRevenueGrowth(),
        totalUnitsSold: this.calculateTotalUnitsSold(),
        totalOrders: this.calculateTotalOrders(),
        monthlySales: this.calculateMonthlySales(),
        topCustomers: this.calculateTopCustomers(),
        monthlyRevenue: this.calculateMonthlyRevenue()
      },
      salesRep: {
        totalCustomers: this.calculateTotalCustomers(),
        avgOrdersPerCustomer: this.calculateAvgOrdersPerCustomer(),
        conversionRatePerRep: this.calculateConversionRatePerRep(),
        customerAcquisitionPerRep: this.calculateCustomerAcquisitionPerRep(),
        topCustomers: this.calculateTopCustomers(),
        salesPerRep: this.calculateSalesPerRep()
      },
      productRegional: {
        revenuePerCategory: this.calculateRevenuePerCategory(),
        profitPerProduct: this.calculateProfitPerProduct(),
        monthlySalesPerRegion: this.calculateMonthlySalesPerRegion(),
        profitPerRegion: this.calculateProfitPerRegion()
      },
      inventory: this.generateInventoryKPIs()
    };
  }
}
