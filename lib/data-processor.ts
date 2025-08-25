import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export interface ProcessedData {
  headers: string[];
  rows: any[];
  summary: {
    totalRows: number;
    numericColumns: string[];
    categories: string[];
  };
}

export const processCSV = (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        const rows = results.data;
        const summary = generateSummary(headers, rows);
        
        resolve({
          headers,
          rows,
          summary
        });
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

export const processExcel = (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        const headers = jsonData[0] as string[];
        const rows = jsonData.slice(1).map(row => {
          const obj: any = {};
          headers.forEach((header, index) => {
            obj[header] = (row as any[])[index];
          });
          return obj;
        });
        
        const summary = generateSummary(headers, rows);
        
        resolve({
          headers,
          rows,
          summary
        });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read Excel file'));
    reader.readAsArrayBuffer(file);
  });
};

export const processJSON = (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target?.result as string);
        let rows: any[];
        
        if (Array.isArray(jsonData)) {
          rows = jsonData;
        } else if (jsonData.data && Array.isArray(jsonData.data)) {
          rows = jsonData.data;
        } else {
          rows = [jsonData];
        }
        
        const headers = rows.length > 0 ? Object.keys(rows[0]) : [];
        const summary = generateSummary(headers, rows);
        
        resolve({
          headers,
          rows,
          summary
        });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read JSON file'));
    reader.readAsText(file);
  });
};

const generateSummary = (headers: string[], rows: any[]) => {
  const numericColumns: string[] = [];
  const categories: string[] = [];
  
  headers.forEach(header => {
    const values = rows.map(row => row[header]).filter(val => val !== null && val !== undefined);
    const numericValues = values.filter(val => !isNaN(Number(val)));
    
    if (numericValues.length > values.length * 0.7) {
      numericColumns.push(header);
    } else {
      const uniqueValues = [...new Set(values)];
      if (uniqueValues.length < 20) {
        categories.push(header);
      }
    }
  });
  
  return {
    totalRows: rows.length,
    numericColumns,
    categories
  };
};

export const processFile = async (file: File): Promise<ProcessedData> => {
  const extension = file.name.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'csv':
      return processCSV(file);
    case 'xlsx':
    case 'xls':
      return processExcel(file);
    case 'json':
      return processJSON(file);
    default:
      throw new Error(`Unsupported file type: ${extension}`);
  }
};
