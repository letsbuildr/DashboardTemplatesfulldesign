// Customer Analytics KPI Calculator
// Responsive calculation service for dynamic customer data

export interface CustomerData {
  customerId: string;
  firstPurchaseDate: Date;
  lastPurchaseDate: Date;
  totalRevenue: number;
  purchaseCount: number;
  acquisitionSource: string;
  status: 'new' | 'returning' | 'churned';
  demographics: {
    age?: number;
    location?: string;
    segment?: string;
  };
  isActive: boolean;
  lastActivityDate: Date;
}

export interface FeedbackData {
  feedbackId: string;
  customerId: string;
  date: Date;
  type: 'complaint' | 'praise' | 'suggestion' | 'neutral';
  sentiment: number; // -1 to 1
  satisfactionScore?: number; // 1-5
  channel: 'email' | 'chat' | 'phone' | 'social';
  keywords: string[];
  product?: string;
  team?: string;
}

export interface NPSData {
  customerId: string;
  score: number; // 0-10
  date: Date;
  segment?: string;
  product?: string;
  referralCount?: number;
}

export class CustomerAnalyticsCalculator {
  
  // ============ OVERVIEW PAGE CALCULATIONS ============
  
  /**
   * Calculate total unique customers
   */
  static calculateTotalCustomers(customers: CustomerData[]): number {
    return new Set(customers.map(c => c.customerId)).size;
  }

  /**
   * Calculate Monthly Active Customers
   * Customers who made at least one interaction in the given month
   */
  static calculateMonthlyActiveCustomers(
    customers: CustomerData[], 
    targetMonth: Date
  ): number {
    const monthStart = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), 1);
    const monthEnd = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 0);
    
    return customers.filter(customer => 
      customer.lastActivityDate >= monthStart && 
      customer.lastActivityDate <= monthEnd &&
      customer.isActive
    ).length;
  }

  /**
   * Calculate Customer Growth Rate
   * ((New Customers This Month - New Customers Last Month) / New Customers Last Month) * 100
   */
  static calculateCustomerGrowthRate(
    customers: CustomerData[], 
    currentMonth: Date, 
    previousMonth: Date
  ): number {
    const currentMonthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const currentMonthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
    
    const previousMonthStart = new Date(previousMonth.getFullYear(), previousMonth.getMonth(), 1);
    const previousMonthEnd = new Date(previousMonth.getFullYear(), previousMonth.getMonth() + 1, 0);

    const newCustomersThisMonth = customers.filter(customer =>
      customer.firstPurchaseDate >= currentMonthStart &&
      customer.firstPurchaseDate <= currentMonthEnd
    ).length;

    const newCustomersLastMonth = customers.filter(customer =>
      customer.firstPurchaseDate >= previousMonthStart &&
      customer.firstPurchaseDate <= previousMonthEnd
    ).length;

    if (newCustomersLastMonth === 0) return 0;
    return ((newCustomersThisMonth - newCustomersLastMonth) / newCustomersLastMonth) * 100;
  }

  /**
   * Calculate Customer Lifetime Value (CLV)
   * Average Order Value * Purchase Frequency * Average Customer Lifespan
   */
  static calculateCLV(customers: CustomerData[]): number {
    if (customers.length === 0) return 0;

    // Average Order Value
    const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalRevenue, 0);
    const totalPurchases = customers.reduce((sum, customer) => sum + customer.purchaseCount, 0);
    const averageOrderValue = totalPurchases > 0 ? totalRevenue / totalPurchases : 0;

    // Purchase Frequency (purchases per customer)
    const purchaseFrequency = totalPurchases / customers.length;

    // Average Customer Lifespan (in months)
    const lifespans = customers.map(customer => {
      const firstPurchase = new Date(customer.firstPurchaseDate);
      const lastPurchase = new Date(customer.lastPurchaseDate);
      const diffTime = Math.abs(lastPurchase.getTime() - firstPurchase.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30)); // Convert to months
    });
    const averageLifespan = lifespans.reduce((sum, lifespan) => sum + lifespan, 0) / lifespans.length;

    return averageOrderValue * purchaseFrequency * averageLifespan;
  }

  /**
   * Calculate Average Revenue Per Customer (ARPC)
   * Total Revenue / Total Customers
   */
  static calculateARPC(customers: CustomerData[]): number {
    if (customers.length === 0) return 0;
    const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalRevenue, 0);
    return totalRevenue / customers.length;
  }

  /**
   * Get Customer Demographics breakdown
   */
  static getCustomerDemographics(customers: CustomerData[]) {
    const ageGroups = customers.reduce((acc, customer) => {
      if (customer.demographics.age) {
        const ageGroup = customer.demographics.age < 25 ? '18-24' :
                        customer.demographics.age < 35 ? '25-34' :
                        customer.demographics.age < 45 ? '35-44' :
                        customer.demographics.age < 55 ? '45-54' : '55+';
        acc[ageGroup] = (acc[ageGroup] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const locations = customers.reduce((acc, customer) => {
      if (customer.demographics.location) {
        acc[customer.demographics.location] = (acc[customer.demographics.location] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return { ageGroups, locations };
  }

  /**
   * Get Acquisition Source breakdown
   */
  static getAcquisitionSourceBreakdown(customers: CustomerData[]) {
    return customers.reduce((acc, customer) => {
      acc[customer.acquisitionSource] = (acc[customer.acquisitionSource] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }

  /**
   * Get Customer Status Trend (New vs Returning)
   */
  static getCustomerStatusTrend(customers: CustomerData[], months: Date[]) {
    return months.map(month => {
      const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
      const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);
      
      const monthCustomers = customers.filter(customer =>
        customer.lastActivityDate >= monthStart && customer.lastActivityDate <= monthEnd
      );

      const newCustomers = monthCustomers.filter(c => c.status === 'new').length;
      const returningCustomers = monthCustomers.filter(c => c.status === 'returning').length;

      return {
        month: month.toISOString().slice(0, 7), // YYYY-MM format
        new: newCustomers,
        returning: returningCustomers
      };
    });
  }

  // ============ RETENTION PAGE CALCULATIONS ============

  /**
   * Calculate Retention Rate (Cohort-based)
   * (Customers Retained in Period / Customers Acquired in Initial Period) * 100
   */
  static calculateRetentionRate(
    customers: CustomerData[], 
    cohortMonth: Date, 
    retentionPeriod: number
  ): number {
    const cohortStart = new Date(cohortMonth.getFullYear(), cohortMonth.getMonth(), 1);
    const cohortEnd = new Date(cohortMonth.getFullYear(), cohortMonth.getMonth() + 1, 0);
    
    const cohortCustomers = customers.filter(customer =>
      customer.firstPurchaseDate >= cohortStart && customer.firstPurchaseDate <= cohortEnd
    );

    const retentionDate = new Date(cohortMonth);
    retentionDate.setMonth(retentionDate.getMonth() + retentionPeriod);
    
    const retainedCustomers = cohortCustomers.filter(customer =>
      customer.lastActivityDate >= retentionDate && customer.isActive
    );

    return cohortCustomers.length > 0 ? (retainedCustomers.length / cohortCustomers.length) * 100 : 0;
  }

  /**
   * Calculate Churn Rate
   * (Customers Lost during a Period / Customers at Start of Period) * 100
   */
  static calculateChurnRate(customers: CustomerData[], periodStart: Date, periodEnd: Date): number {
    const customersAtStart = customers.filter(customer =>
      customer.firstPurchaseDate <= periodStart && customer.isActive
    );

    const churnedCustomers = customersAtStart.filter(customer =>
      customer.lastActivityDate < periodEnd && customer.status === 'churned'
    );

    return customersAtStart.length > 0 ? (churnedCustomers.length / customersAtStart.length) * 100 : 0;
  }

  /**
   * Identify At-Risk Customers
   * Customers with declining activity (no purchase in last 60+ days)
   */
  static getAtRiskCustomers(customers: CustomerData[], riskThresholdDays: number = 60): CustomerData[] {
    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() - riskThresholdDays);

    return customers.filter(customer =>
      customer.isActive && customer.lastActivityDate < thresholdDate
    );
  }

  /**
   * Calculate Repeat Purchase Rate
   * (Number of Customers with >1 Purchase / Total Customers) * 100
   */
  static calculateRepeatPurchaseRate(customers: CustomerData[]): number {
    if (customers.length === 0) return 0;
    const repeatCustomers = customers.filter(customer => customer.purchaseCount > 1);
    return (repeatCustomers.length / customers.length) * 100;
  }

  /**
   * Calculate Average Tenure
   * Average time between first and last purchase for each customer
   */
  static calculateAverageTenure(customers: CustomerData[]): number {
    if (customers.length === 0) return 0;
    
    const tenures = customers.map(customer => {
      const diffTime = Math.abs(customer.lastPurchaseDate.getTime() - customer.firstPurchaseDate.getTime());
      return diffTime / (1000 * 60 * 60 * 24); // Convert to days
    });

    return tenures.reduce((sum, tenure) => sum + tenure, 0) / tenures.length;
  }

  // ============ FEEDBACK & SENTIMENT CALCULATIONS ============

  /**
   * Calculate total feedback submissions
   */
  static calculateTotalFeedback(feedback: FeedbackData[]): number {
    return feedback.length;
  }

  /**
   * Get Feedback Type Distribution
   */
  static getFeedbackTypeDistribution(feedback: FeedbackData[]) {
    return feedback.reduce((acc, item) => {
      acc[item.type] = (acc[item.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }

  /**
   * Calculate Average Sentiment Score
   */
  static calculateAverageSentiment(feedback: FeedbackData[]): number {
    if (feedback.length === 0) return 0;
    const totalSentiment = feedback.reduce((sum, item) => sum + item.sentiment, 0);
    return totalSentiment / feedback.length;
  }

  /**
   * Calculate Average Satisfaction Score
   */
  static calculateAverageSatisfaction(feedback: FeedbackData[]): number {
    const ratingsOnly = feedback.filter(item => item.satisfactionScore !== undefined);
    if (ratingsOnly.length === 0) return 0;
    const totalRating = ratingsOnly.reduce((sum, item) => sum + (item.satisfactionScore || 0), 0);
    return totalRating / ratingsOnly.length;
  }

  /**
   * Get Top Keywords from feedback
   */
  static getTopKeywords(feedback: FeedbackData[], limit: number = 10): Array<{keyword: string, count: number}> {
    const keywordCounts = feedback.reduce((acc, item) => {
      item.keywords.forEach(keyword => {
        acc[keyword] = (acc[keyword] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(keywordCounts)
      .map(([keyword, count]) => ({ keyword, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  // ============ NPS & LOYALTY CALCULATIONS ============

  /**
   * Calculate Net Promoter Score
   * % Promoters (9-10) - % Detractors (0-6)
   */
  static calculateNPS(npsData: NPSData[]): number {
    if (npsData.length === 0) return 0;

    const promoters = npsData.filter(item => item.score >= 9).length;
    const detractors = npsData.filter(item => item.score <= 6).length;
    
    const promoterPercentage = (promoters / npsData.length) * 100;
    const detractorPercentage = (detractors / npsData.length) * 100;
    
    return promoterPercentage - detractorPercentage;
  }

  /**
   * Get NPS Distribution
   */
  static getNPSDistribution(npsData: NPSData[]) {
    const promoters = npsData.filter(item => item.score >= 9).length;
    const passives = npsData.filter(item => item.score >= 7 && item.score <= 8).length;
    const detractors = npsData.filter(item => item.score <= 6).length;

    return {
      promoters,
      passives,
      detractors,
      total: npsData.length
    };
  }

  /**
   * Calculate NPS by Segment
   */
  static getNPSBySegment(npsData: NPSData[]) {
    const segments = [...new Set(npsData.map(item => item.segment).filter(Boolean))];
    
    return segments.map(segment => {
      const segmentData = npsData.filter(item => item.segment === segment);
      return {
        segment,
        nps: this.calculateNPS(segmentData),
        count: segmentData.length
      };
    });
  }

  /**
   * Calculate Referral Rate
   */
  static calculateReferralRate(customers: CustomerData[], npsData: NPSData[]): number {
    const totalReferrals = npsData.reduce((sum, item) => sum + (item.referralCount || 0), 0);
    return customers.length > 0 ? (totalReferrals / customers.length) * 100 : 0;
  }

  /**
   * Compare Purchase Frequency by NPS Category
   */
  static getPurchaseFrequencyByNPS(customers: CustomerData[], npsData: NPSData[]) {
    const customerNPSMap = new Map(npsData.map(item => [item.customerId, item.score]));
    
    const promoters = customers.filter(c => {
      const score = customerNPSMap.get(c.customerId);
      return score !== undefined && score >= 9;
    });
    
    const passives = customers.filter(c => {
      const score = customerNPSMap.get(c.customerId);
      return score !== undefined && score >= 7 && score <= 8;
    });
    
    const detractors = customers.filter(c => {
      const score = customerNPSMap.get(c.customerId);
      return score !== undefined && score <= 6;
    });

    const avgFrequency = (customerGroup: CustomerData[]) => 
      customerGroup.length > 0 
        ? customerGroup.reduce((sum, c) => sum + c.purchaseCount, 0) / customerGroup.length 
        : 0;

    return {
      promoters: avgFrequency(promoters),
      passives: avgFrequency(passives),
      detractors: avgFrequency(detractors)
    };
  }
}
