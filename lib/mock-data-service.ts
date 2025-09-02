// Mock Data Service for Customer Analytics Dashboard
// Generates realistic sample data for testing KPI calculations

import { CustomerData, FeedbackData, NPSData } from './customer-analytics-calculator';

export class MockDataService {
  
  /**
   * Generate mock customer data
   */
  static generateCustomerData(count: number = 1000): CustomerData[] {
    const customers: CustomerData[] = [];
    const acquisitionSources = ['Google Ads', 'Facebook', 'Organic Search', 'Email Campaign', 'Referral', 'Direct'];
    const locations = ['New York', 'California', 'Texas', 'Florida', 'Illinois', 'Pennsylvania'];
    const segments = ['Premium', 'Standard', 'Basic'];
    
    for (let i = 0; i < count; i++) {
      const firstPurchaseDate = new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
      const lastPurchaseDate = new Date(firstPurchaseDate.getTime() + Math.random() * (Date.now() - firstPurchaseDate.getTime()));
      const lastActivityDate = new Date(lastPurchaseDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
      
      const purchaseCount = Math.floor(Math.random() * 20) + 1;
      const avgOrderValue = 50 + Math.random() * 200;
      const totalRevenue = purchaseCount * avgOrderValue;
      
      const isActive = Math.random() > 0.15; // 85% active customers
      const status = Math.random() > 0.3 ? 'returning' : 'new';
      
      customers.push({
        customerId: `customer_${i + 1}`,
        firstPurchaseDate,
        lastPurchaseDate,
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        purchaseCount,
        acquisitionSource: acquisitionSources[Math.floor(Math.random() * acquisitionSources.length)],
        status: isActive ? status : 'churned',
        demographics: {
          age: 18 + Math.floor(Math.random() * 50),
          location: locations[Math.floor(Math.random() * locations.length)],
          segment: segments[Math.floor(Math.random() * segments.length)]
        },
        isActive,
        lastActivityDate
      });
    }
    
    return customers;
  }

  /**
   * Generate mock feedback data
   */
  static generateFeedbackData(customerIds: string[], count: number = 500): FeedbackData[] {
    const feedback: FeedbackData[] = [];
    const types: Array<'complaint' | 'praise' | 'suggestion' | 'neutral'> = ['complaint', 'praise', 'suggestion', 'neutral'];
    const channels: Array<'email' | 'chat' | 'phone' | 'social'> = ['email', 'chat', 'phone', 'social'];
    const products = ['Product A', 'Product B', 'Product C', 'Service X', 'Service Y'];
    const teams = ['Support', 'Sales', 'Product', 'Engineering', 'Marketing'];
    
    const keywordsByType = {
      complaint: ['slow', 'bug', 'error', 'problem', 'issue', 'broken', 'frustrated', 'disappointed'],
      praise: ['excellent', 'amazing', 'love', 'great', 'fantastic', 'helpful', 'satisfied', 'recommend'],
      suggestion: ['improve', 'feature', 'add', 'enhance', 'better', 'consider', 'would like', 'request'],
      neutral: ['question', 'inquiry', 'information', 'help', 'support', 'clarification', 'update']
    };
    
    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      const customerId = customerIds[Math.floor(Math.random() * customerIds.length)];
      const date = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
      
      // Generate sentiment based on type
      let sentiment: number;
      switch (type) {
        case 'complaint':
          sentiment = -0.8 + Math.random() * 0.6; // -0.8 to -0.2
          break;
        case 'praise':
          sentiment = 0.3 + Math.random() * 0.7; // 0.3 to 1.0
          break;
        case 'suggestion':
          sentiment = -0.2 + Math.random() * 0.6; // -0.2 to 0.4
          break;
        default:
          sentiment = -0.3 + Math.random() * 0.6; // -0.3 to 0.3
      }
      
      // Generate satisfaction score based on sentiment
      const satisfactionScore = sentiment > 0 
        ? Math.floor(3.5 + sentiment * 1.5) 
        : Math.floor(2.5 + sentiment * 1.5);
      
      const keywords = keywordsByType[type].slice(0, Math.floor(Math.random() * 3) + 1);
      
      feedback.push({
        feedbackId: `feedback_${i + 1}`,
        customerId,
        date,
        type,
        sentiment: Math.round(sentiment * 100) / 100,
        satisfactionScore: Math.max(1, Math.min(5, satisfactionScore)),
        channel: channels[Math.floor(Math.random() * channels.length)],
        keywords,
        product: Math.random() > 0.3 ? products[Math.floor(Math.random() * products.length)] : undefined,
        team: teams[Math.floor(Math.random() * teams.length)]
      });
    }
    
    return feedback;
  }

  /**
   * Generate mock NPS data
   */
  static generateNPSData(customerIds: string[], count: number = 300): NPSData[] {
    const npsData: NPSData[] = [];
    const segments = ['Premium', 'Standard', 'Basic'];
    const products = ['Product A', 'Product B', 'Product C'];
    
    for (let i = 0; i < count; i++) {
      const customerId = customerIds[Math.floor(Math.random() * customerIds.length)];
      const date = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
      
      // Generate score with realistic distribution
      // More likely to be in middle ranges (6-8), with some promoters and detractors
      let score: number;
      const rand = Math.random();
      if (rand < 0.15) {
        score = Math.floor(Math.random() * 7); // 0-6 (Detractors)
      } else if (rand < 0.35) {
        score = 7 + Math.floor(Math.random() * 2); // 7-8 (Passives)
      } else {
        score = 9 + Math.floor(Math.random() * 2); // 9-10 (Promoters)
      }
      
      const referralCount = score >= 9 ? Math.floor(Math.random() * 3) : 0; // Only promoters refer
      
      npsData.push({
        customerId,
        score,
        date,
        segment: segments[Math.floor(Math.random() * segments.length)],
        product: Math.random() > 0.2 ? products[Math.floor(Math.random() * products.length)] : undefined,
        referralCount
      });
    }
    
    return npsData;
  }

  /**
   * Generate complete mock dataset for dashboard
   */
  static generateCompleteDataset() {
    const customers = this.generateCustomerData(1000);
    const customerIds = customers.map(c => c.customerId);
    const feedback = this.generateFeedbackData(customerIds, 500);
    const npsData = this.generateNPSData(customerIds, 300);
    
    return {
      customers,
      feedback,
      npsData
    };
  }

  /**
   * Generate time series data for trends
   */
  static generateTimeSeriesData(months: number = 12) {
    const data = [];
    const baseDate = new Date();
    baseDate.setMonth(baseDate.getMonth() - months);
    
    for (let i = 0; i < months; i++) {
      const month = new Date(baseDate);
      month.setMonth(month.getMonth() + i);
      
      // Generate trending data with some randomness
      const trend = i * 0.1; // Slight upward trend
      const randomVariation = (Math.random() - 0.5) * 0.2;
      
      data.push({
        month: month.toISOString().slice(0, 7), // YYYY-MM format
        totalCustomers: Math.floor(800 + i * 50 + Math.random() * 100),
        activeCustomers: Math.floor(600 + i * 40 + Math.random() * 80),
        newCustomers: Math.floor(50 + i * 5 + Math.random() * 20),
        churnRate: Math.max(0, 8 - trend + randomVariation),
        retentionRate: Math.min(100, 85 + trend - randomVariation),
        npsScore: Math.max(-100, Math.min(100, 45 + trend * 10 + randomVariation * 20)),
        avgSentiment: Math.max(-1, Math.min(1, 0.2 + trend * 0.1 + randomVariation * 0.3))
      });
    }
    
    return data;
  }
}
