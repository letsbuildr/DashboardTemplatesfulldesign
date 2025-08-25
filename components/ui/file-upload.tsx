'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadIcon } from './icons';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, className = '' }) => {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setUploading(true);
      onFileUpload(acceptedFiles[0]);
      setTimeout(() => setUploading(false), 1000);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/json': ['.json']
    },
    multiple: false
  });

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-sm font-semibold text-text-secondary tracking-wide">
          Upload Data
        </h3>
        <UploadIcon className="w-4 h-4 text-text-secondary" />
      </div>
      
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-primary-blue bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${uploading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input {...getInputProps()} />
        <UploadIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        {uploading ? (
          <p className="text-text-secondary">Processing file...</p>
        ) : isDragActive ? (
          <p className="text-primary-blue font-medium">Drop the file here...</p>
        ) : (
          <div>
            <p className="text-text-primary font-medium mb-2">
              Drag & drop your data file here
            </p>
            <p className="text-text-secondary text-sm">
              or click to browse (CSV, Excel, JSON)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
