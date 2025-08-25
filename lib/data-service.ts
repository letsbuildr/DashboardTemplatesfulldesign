import { KPICalculator, SalesRecord, KPIResults, InventoryRecord, WarehouseInfo } from './kpi-calculator';

export interface DataUpload {
  id: string;
  filename: string;
  uploadTime: string;
  status: 'processing' | 'processed' | 'error';
  recordCount: number;
}

export class DataService {
  private static instance: DataService;
  private currentData: SalesRecord[] = [];
  private previousData: SalesRecord[] = [];
  private inventoryData: InventoryRecord[] = [];
  private warehouseData: WarehouseInfo[] = [];
  private kpis: KPIResults | null = null;
  private subscribers: Array<(kpis: KPIResults) => void> = [];
  private uploadStatus: 'idle' | 'uploading' | 'processing' | 'completed' | 'error' = 'idle';
  private recentUploads: Array<{ name: string; uploadTime: string; status: 'processing' | 'completed' | 'error' }> = [];

  private constructor() {}

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  // Subscribe to KPI updates
  subscribe(callback: (kpis: KPIResults) => void): () => void {
    this.subscribers.push(callback);
    
    // Send current KPIs if available
    if (this.kpis) {
      callback(this.kpis);
    }

    // Return unsubscribe function
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
    };
  }

  // Notify all subscribers of KPI updates
  private notifySubscribers(): void {
    if (this.kpis) {
      this.subscribers.forEach(callback => callback(this.kpis!));
    }
  }

  // Parse CSV data
  private parseCSV(csvContent: string): SalesRecord[] {
    const lines = csvContent.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map((line, index) => {
      const values = line.split(',').map(v => v.trim());
      const record: any = {};
      
      headers.forEach((header, i) => {
        const value = values[i] || '';
        
        // Map common CSV headers to our interface
        switch (header.toLowerCase()) {
          case 'sale_id':
          case 'saleid':
          case 'id':
            record.saleId = value;
            break;
          case 'customer_id':
          case 'customerid':
            record.customerId = value;
            break;
          case 'employee_id':
          case 'employeeid':
          case 'rep_id':
            record.employeeId = value;
            break;
          case 'product_id':
          case 'productid':
            record.productId = value;
            break;
          case 'product_name':
          case 'productname':
          case 'product':
            record.productName = value;
            break;
          case 'product_category':
          case 'category':
            record.productCategory = value;
            break;
          case 'region':
            record.region = value;
            break;
          case 'units_sold':
          case 'quantity':
          case 'qty':
            record.unitsSold = parseFloat(value) || 0;
            break;
          case 'product_price':
          case 'price':
          case 'unit_price':
            record.productPrice = parseFloat(value) || 0;
            break;
          case 'discount':
            record.discount = parseFloat(value) || 0;
            break;
          case 'cost':
          case 'unit_cost':
            record.cost = parseFloat(value) || 0;
            break;
          case 'sale_date':
          case 'date':
            record.saleDate = value;
            break;
          case 'customer_join_date':
          case 'join_date':
            record.customerJoinDate = value;
            break;
        }
      });

      // Generate missing required fields
      if (!record.saleId) record.saleId = `sale_${index + 1}`;
      if (!record.customerId) record.customerId = `customer_${Math.floor(Math.random() * 1000)}`;
      if (!record.employeeId) record.employeeId = `emp_${Math.floor(Math.random() * 10)}`;
      if (!record.productId) record.productId = `prod_${index + 1}`;
      if (!record.productName) record.productName = 'Unknown Product';
      if (!record.productCategory) record.productCategory = 'General';
      if (!record.region) record.region = 'Unknown';
      if (!record.saleDate) record.saleDate = new Date().toISOString();

      return record as SalesRecord;
    });
  }

  // Parse JSON data
  private parseJSON(jsonContent: string): SalesRecord[] {
    try {
      const data = JSON.parse(jsonContent);
      const records = Array.isArray(data) ? data : [data];
      
      return records.map((item, index) => ({
        saleId: item.saleId || item.sale_id || item.id || `sale_${index + 1}`,
        customerId: item.customerId || item.customer_id || `customer_${Math.floor(Math.random() * 1000)}`,
        employeeId: item.employeeId || item.employee_id || item.rep_id || `emp_${Math.floor(Math.random() * 10)}`,
        productId: item.productId || item.product_id || `prod_${index + 1}`,
        productName: item.productName || item.product_name || item.product || 'Unknown Product',
        productCategory: item.productCategory || item.product_category || item.category || 'General',
        region: item.region || 'Unknown',
        unitsSold: parseFloat(item.unitsSold || item.units_sold || item.quantity || item.qty) || 0,
        productPrice: parseFloat(item.productPrice || item.product_price || item.price || item.unit_price) || 0,
        discount: parseFloat(item.discount) || 0,
        cost: parseFloat(item.cost || item.unit_cost) || 0,
        saleDate: item.saleDate || item.sale_date || item.date || new Date().toISOString(),
        customerJoinDate: item.customerJoinDate || item.customer_join_date || item.join_date
      }));
    } catch (error) {
      throw new Error('Invalid JSON format');
    }
  }

  // Process uploaded file
  async processFile(file: File): Promise<DataUpload> {
    const upload: DataUpload = {
      id: `upload_${Date.now()}`,
      filename: file.name,
      uploadTime: new Date().toISOString(),
      status: 'processing',
      recordCount: 0
    };

    this.recentUploads.unshift(upload);

    try {
      const content = await file.text();
      let newRecords: SalesRecord[] = [];

      if (file.name.toLowerCase().endsWith('.csv')) {
        newRecords = this.parseCSV(content);
      } else if (file.name.toLowerCase().endsWith('.json')) {
        newRecords = this.parseJSON(content);
      } else {
        throw new Error('Unsupported file format. Please upload CSV or JSON files.');
      }

      // Store previous data for growth calculations
      this.previousData = [...this.currentData];
      
      // Update current data
      this.currentData = [...this.currentData, ...newRecords];
      
      // Update upload status
      upload.status = 'processed';
      upload.recordCount = newRecords.length;

      // Recalculate KPIs
      await this.recalculateKPIs();

      return upload;
    } catch (error) {
      upload.status = 'error';
      throw error;
    }
  }

  // Recalculate all KPIs
  private async recalculateKPIs(): Promise<void> {
    if (this.currentData.length === 0) {
      this.generateSampleData();
    }
    
    if (this.inventoryData.length === 0) {
      this.generateSampleInventoryData();
    }

    const calculator = new KPICalculator(
      this.currentData, 
      this.previousData,
      this.inventoryData,
      this.warehouseData
    );
    this.kpis = calculator.calculateAllKPIs();
    this.notifySubscribers();
  }

  // Get current KPIs
  getCurrentKPIs(): KPIResults | null {
    return this.kpis;
  }

  // Get recent uploads
  getRecentUploads(): Array<{ name: string; uploadTime: string; status: 'processing' | 'completed' | 'error' }> {
    return this.recentUploads.slice(0, 5);
  }

  // Get data summary
  getDataSummary() {
    return {
      totalRecords: this.currentData.length,
      totalUploads: this.recentUploads.length,
      lastUpload: this.recentUploads[0]?.uploadTime,
      processedUploads: this.recentUploads.filter(u => u.status === 'processed').length
    };
  }

  // Clear all data (for testing)
  clearData(): void {
    this.currentData = [];
    this.previousData = [];
    this.inventoryData = [];
    this.warehouseData = [];
    this.kpis = null;
    this.notifySubscribers();
  }

  // Generate sample data for demo
  generateSampleData(): void {
    const sampleData: SalesRecord[] = [
      {
        saleId: 'sale_001',
        customerId: 'cust_001',
        employeeId: 'emp_001',
        productId: 'prod_001',
        productName: 'iPhone 15 Pro',
        productCategory: 'Electronics',
        region: 'North America',
        unitsSold: 2,
        productPrice: 999,
        discount: 50,
        cost: 700,
        saleDate: '2024-01-15T10:00:00Z'
      },
      {
        saleId: 'sale_002',
        customerId: 'cust_002',
        employeeId: 'emp_002',
        productId: 'prod_002',
        productName: 'MacBook Pro',
        productCategory: 'Electronics',
        region: 'Europe',
        unitsSold: 1,
        productPrice: 2499,
        discount: 100,
        cost: 1800,
        saleDate: '2024-02-20T14:30:00Z'
      },
      {
        saleId: 'sale_003',
        customerId: 'cust_003',
        employeeId: 'emp_001',
        productId: 'prod_003',
        productName: 'Nike Air Max',
        productCategory: 'Sports',
        region: 'North America',
        unitsSold: 3,
        productPrice: 150,
        discount: 15,
        cost: 80,
        saleDate: '2024-03-10T09:15:00Z'
      }
    ];

    this.currentData = sampleData;
    this.recalculateKPIs();

    // Add sample upload record
    this.recentUploads.unshift({
      name: 'sample_sales_data.json',
      uploadTime: new Date().toISOString(),
      status: 'processed'
    });
  }

  // Generate sample inventory data for testing
  private generateSampleInventoryData(): void {
    const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'];
    const warehouses = [
      { warehouseId: 'WH001', warehouseName: 'Main Warehouse', totalCapacity: 10000, usedCapacity: 7500 },
      { warehouseId: 'WH002', warehouseName: 'Secondary Warehouse', totalCapacity: 8000, usedCapacity: 5200 },
      { warehouseId: 'WH003', warehouseName: 'Distribution Center', totalCapacity: 12000, usedCapacity: 9600 }
    ];

    this.warehouseData = warehouses;

    const products = [
      // Electronics
      { name: 'Wireless Earbuds', category: 'Electronics', cost: 45.00 },
      { name: 'Smartphone Case', category: 'Electronics', cost: 12.99 },
      { name: 'Bluetooth Speaker', category: 'Electronics', cost: 89.99 },
      { name: 'USB Cable', category: 'Electronics', cost: 8.50 },
      { name: 'Power Bank', category: 'Electronics', cost: 25.00 },
      
      // Clothing
      { name: 'Cotton T-Shirt', category: 'Clothing', cost: 15.00 },
      { name: 'Denim Jeans', category: 'Clothing', cost: 45.00 },
      { name: 'Running Shoes', category: 'Clothing', cost: 75.00 },
      { name: 'Winter Jacket', category: 'Clothing', cost: 120.00 },
      { name: 'Baseball Cap', category: 'Clothing', cost: 18.00 },
      
      // Home & Garden
      { name: 'Coffee Maker', category: 'Home & Garden', cost: 65.00 },
      { name: 'Garden Hose', category: 'Home & Garden', cost: 28.00 },
      { name: 'Throw Pillow', category: 'Home & Garden', cost: 22.00 },
      { name: 'LED Light Bulb', category: 'Home & Garden', cost: 9.99 },
      { name: 'Plant Pot', category: 'Home & Garden', cost: 14.50 },
      
      // Sports
      { name: 'Yoga Mat', category: 'Sports', cost: 35.00 },
      { name: 'Water Bottle', category: 'Sports', cost: 16.00 },
      { name: 'Tennis Racket', category: 'Sports', cost: 85.00 },
      { name: 'Basketball', category: 'Sports', cost: 28.00 },
      { name: 'Fitness Tracker', category: 'Sports', cost: 120.00 },
      
      // Books
      { name: 'Business Strategy Guide', category: 'Books', cost: 24.99 },
      { name: 'Cooking Cookbook', category: 'Books', cost: 19.99 },
      { name: 'Fiction Novel', category: 'Books', cost: 14.99 },
      { name: 'Self-Help Book', category: 'Books', cost: 22.50 },
      { name: 'Technical Manual', category: 'Books', cost: 45.00 }
    ];

    const writeOffReasons = ['Damaged', 'Expired', 'Lost', 'Defective', 'Theft'];
    const currentDate = new Date();

    this.inventoryData = products.map((product, index) => {
      const warehouseIndex = index % warehouses.length;
      const warehouse = warehouses[warehouseIndex];
      
      // Generate realistic stock levels
      const currentStock = Math.floor(Math.random() * 200) + 10;
      const minimumThreshold = Math.floor(currentStock * 0.2) + 5;
      const reorderPoint = Math.floor(currentStock * 0.3) + 10;
      
      // Generate sales and received quantities
      const quantitySold = Math.floor(Math.random() * 50) + 5;
      const quantityReceived = Math.floor(Math.random() * 80) + 20;
      
      // Generate stock age (0-120 days)
      const stockAge = Math.floor(Math.random() * 120);
      
      // Generate opening/closing stock for turnover calculations
      const openingStock = currentStock + quantitySold - quantityReceived;
      const closingStock = currentStock;
      
      // Generate write-offs (some products have no write-offs)
      const writeOffQuantity = Math.random() < 0.3 ? Math.floor(Math.random() * 5) : 0;
      const writeOffReason = writeOffQuantity > 0 ? writeOffReasons[Math.floor(Math.random() * writeOffReasons.length)] : '';
      
      // Generate dates
      const receivedDate = new Date(currentDate);
      receivedDate.setDate(receivedDate.getDate() - Math.floor(Math.random() * 30));
      
      const lastSaleDate = new Date(currentDate);
      lastSaleDate.setDate(lastSaleDate.getDate() - Math.floor(Math.random() * 15));

      return {
        productId: `PROD${String(index + 1).padStart(3, '0')}`,
        productName: product.name,
        productCategory: product.category,
        warehouseId: warehouse.warehouseId,
        warehouseName: warehouse.warehouseName,
        currentStock,
        unitCost: product.cost,
        minimumThreshold,
        reorderPoint,
        quantitySold,
        quantityReceived,
        receivedDate: receivedDate.toISOString().split('T')[0],
        stockAge,
        openingStock: Math.max(0, openingStock),
        closingStock,
        writeOffQuantity,
        writeOffReason,
        lastSaleDate: lastSaleDate.toISOString().split('T')[0]
      };
    });
  }

  // Get inventory data
  getInventoryData(): InventoryRecord[] {
    return this.inventoryData;
  }

  // Get warehouse data
  getWarehouseData(): WarehouseInfo[] {
    return this.warehouseData;
  }

  // Refresh sample inventory data
  refreshInventoryData(): void {
    this.generateSampleInventoryData();
    this.recalculateKPIs();
  }
}
