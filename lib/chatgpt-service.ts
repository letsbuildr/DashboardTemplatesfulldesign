import OpenAI from 'openai';
import { ProcessedData } from './data-processor';

export interface AnalysisResult {
  insights: string[];
  metrics: {
    totalRevenue?: number;
    averageValue?: number;
    growth?: number;
    topCategories?: { name: string; value: number }[];
  };
  chartData: {
    barChart: { name: string; value: number }[];
    lineChart: { name: string; value: number }[];
  };
  summary: string;
}

class ChatGPTService {
  private openai: OpenAI | null = null;

  constructor() {
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
    if (apiKey) {
      this.openai = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true
      });
    }
  }

  async analyzeData(data: ProcessedData): Promise<AnalysisResult> {
    if (!this.openai) {
      return this.generateMockAnalysis(data);
    }

    try {
      const prompt = this.createAnalysisPrompt(data);
      
      const response = await this.openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a data analyst expert. Analyze the provided data and return insights in the specified JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      });

      const result = response.choices[0]?.message?.content;
      if (result) {
        return JSON.parse(result);
      }
    } catch (error) {
      console.error('ChatGPT API error:', error);
    }

    return this.generateMockAnalysis(data);
  }

  private createAnalysisPrompt(data: ProcessedData): string {
    const sampleData = data.rows.slice(0, 10);
    
    return `
Analyze this dataset and provide insights in the following JSON format:

{
  "insights": ["insight1", "insight2", "insight3"],
  "metrics": {
    "totalRevenue": number,
    "averageValue": number,
    "growth": number,
    "topCategories": [{"name": "category", "value": number}]
  },
  "chartData": {
    "barChart": [{"name": "item", "value": number}],
    "lineChart": [{"name": "period", "value": number}]
  },
  "summary": "Brief summary of key findings"
}

Dataset Info:
- Total rows: ${data.summary.totalRows}
- Headers: ${data.headers.join(', ')}
- Numeric columns: ${data.summary.numericColumns.join(', ')}
- Category columns: ${data.summary.categories.join(', ')}

Sample data (first 10 rows):
${JSON.stringify(sampleData, null, 2)}

Focus on:
1. Revenue/sales analysis if applicable
2. Trends and patterns
3. Top performing categories
4. Growth metrics
5. Actionable insights
`;
  }

  private generateMockAnalysis(data: ProcessedData): AnalysisResult {
    const numericCols = data.summary.numericColumns;
    const categoryCols = data.summary.categories;
    
    // Generate mock metrics based on actual data
    let totalRevenue = 0;
    let averageValue = 0;
    
    if (numericCols.length > 0) {
      const values = data.rows.map(row => Number(row[numericCols[0]]) || 0);
      totalRevenue = values.reduce((sum, val) => sum + val, 0);
      averageValue = totalRevenue / values.length;
    }

    // Generate chart data
    const barChart = categoryCols.length > 0 ? 
      this.generateCategoryChart(data, categoryCols[0], numericCols[0]) :
      [
        { name: 'Q1', value: Math.floor(totalRevenue * 0.2) },
        { name: 'Q2', value: Math.floor(totalRevenue * 0.3) },
        { name: 'Q3', value: Math.floor(totalRevenue * 0.3) },
        { name: 'Q4', value: Math.floor(totalRevenue * 0.2) }
      ];

    const lineChart = this.generateTimeSeriesChart(data.summary.totalRows);

    return {
      insights: [
        `Dataset contains ${data.summary.totalRows} records with ${data.headers.length} columns`,
        `Identified ${numericCols.length} numeric columns for analysis`,
        `Found ${categoryCols.length} categorical dimensions`,
        totalRevenue > 0 ? `Total value across dataset: ${totalRevenue.toLocaleString()}` : 'No revenue data detected',
        averageValue > 0 ? `Average value per record: ${averageValue.toFixed(2)}` : 'Analyzing data patterns'
      ],
      metrics: {
        totalRevenue: Math.floor(totalRevenue),
        averageValue: Math.floor(averageValue),
        growth: Math.floor(Math.random() * 20) + 5,
        topCategories: barChart.slice(0, 3)
      },
      chartData: {
        barChart,
        lineChart
      },
      summary: `Analysis of ${data.summary.totalRows} records reveals key patterns across ${numericCols.length} numeric metrics. ${totalRevenue > 0 ? `Total value of ${totalRevenue.toLocaleString()} identified.` : 'Data structure analyzed for insights.'}`
    };
  }

  private generateCategoryChart(data: ProcessedData, categoryCol: string, valueCol: string) {
    const categoryMap = new Map<string, number>();
    
    data.rows.forEach(row => {
      const category = row[categoryCol];
      const value = Number(row[valueCol]) || 0;
      categoryMap.set(category, (categoryMap.get(category) || 0) + value);
    });

    return Array.from(categoryMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }

  private generateTimeSeriesChart(totalRows: number) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map(month => ({
      name: month,
      value: Math.floor(Math.random() * (totalRows * 100)) + totalRows * 50
    }));
  }
}

export const chatGPTService = new ChatGPTService();
