import React, { useState, useCallback, useRef, useEffect } from 'react';
import { FileIcon } from './FileIcon';
import { GoogleGenAI } from "@google/genai";

type ConversionState = 'idle' | 'processing' | 'success' | 'error';

interface ConversionToolProps {
  onConversionComplete: (originalFile: File, outputFormat: string) => void;
}

// Updated to reflect AI analysis capabilities
const formatOptions: { [key: string]: string[] } = {
  'PDF': ['TXT'],
  'JPG': ['TXT'],
  'JPEG': ['TXT'],
  'PNG': ['TXT'],
  'WEBP': ['TXT'],
  'default': ['TXT']
};

const getFileExtension = (filename: string) => {
    return filename.split('.').pop()?.toUpperCase() || '';
}

const getMimeType = (filename: string): string | null => {
    const ext = getFileExtension(filename).toLowerCase();
    const mimeTypes: { [key: string]: string } = {
        'pdf': 'application/pdf',
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png': 'image/png',
        'webp': 'image/webp',
    };
    return mimeTypes[ext] || null;
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // result is a data URL like "data:image/png;base64,iVBORw0KGgo..."
      // We only need the base64 part
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};


const UploadPlaceholderIcon = () => (
    <div className="relative w-20 h-20 mb-4">
        <div className="absolute inset-0 bg-blue-500 rounded-full opacity-20 blur-lg"></div>
        <svg className="relative w-20 h-20 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
    </div>
);

const ProcessingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <style>{`
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            .animate-spin-slow {
                animation: spin 3s linear infinite;
            }
        `}</style>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" className="animate-spin-slow" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const ConversionTool: React.FC<ConversionToolProps> = ({ onConversionComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [conversionState, setConversionState] = useState<ConversionState>('idle');
  const [outputFormat, setOutputFormat] = useState<string>('TXT');
  const [statusText, setStatusText] = useState<string>('');
  const [apiResponse, setApiResponse] = useState<string>('');
  const [availableFormats, setAvailableFormats] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (file) {
      const ext = getFileExtension(file.name);
      const formats = formatOptions[ext] || [];
      setAvailableFormats(formats);
      if (formats.length > 0) {
        setOutputFormat(formats[0]);
      } else {
        setConversionState('error');
        setStatusText(`File type ".${ext}" is not supported for AI analysis.`);
      }
    } else {
        setAvailableFormats([]);
    }
  }, [file]);
  
  const handleFileSelect = (selectedFile: File | null) => {
    if (selectedFile) {
      setFile(selectedFile);
      setConversionState('idle');
      setStatusText('');
      setApiResponse('');
    }
  };

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, []);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleConvert = async () => {
    if (!file) return;

    const mimeType = getMimeType(file.name);
    if (!mimeType) {
        setConversionState('error');
        setStatusText(`Unsupported file type: ${getFileExtension(file.name)}`);
        return;
    }

    setConversionState('processing');
    setStatusText('Preparing file for analysis...');

    try {
        const base64Data = await fileToBase64(file);
        setStatusText('Communicating with AI...');

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        let prompt = '';
        if (mimeType.startsWith('image/')) {
            prompt = 'Describe this image in detail.';
        } else if (mimeType === 'application/pdf') {
            prompt = 'Summarize this document, highlighting the key points in a few paragraphs.';
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { text: prompt },
                    { inlineData: { mimeType, data: base64Data } }
                ]
            },
        });
        
        setApiResponse(response.text);
        onConversionComplete(file, outputFormat);
        setConversionState('success');
        setStatusText('Analysis Successful!');

    } catch (error) {
        console.error("Gemini API call failed:", error);
        setConversionState('error');
        setStatusText('An error occurred during AI analysis. Please try again.');
    }
  };

  const handleReset = () => {
      setFile(null);
      setConversionState('idle');
      setStatusText('');
      setApiResponse('');
  };

  const handleDownload = () => {
    if (!file || !apiResponse) return;

    const originalFilename = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const newFilename = `${originalFilename}_analysis.txt`;
    
    const blob = new Blob([apiResponse], { type: 'text/plain;charset=utf-8' });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', newFilename);

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="converter" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto transition-all duration-300">
          {!file ? (
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`border-4 border-dashed rounded-lg p-10 text-center cursor-pointer transition-colors duration-300 ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}`}
              onClick={triggerFileSelect}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files ? e.target.files[0] : null)}
              />
              <div className="flex flex-col items-center">
                <UploadPlaceholderIcon />
                <p className="text-xl font-semibold text-gray-700">Drag & Drop your file here</p>
                <p className="text-gray-500 mt-2">or</p>
                <button type="button" className="mt-4 bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                  Browse File
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
                  <div className="flex items-center space-x-4">
                      <FileIcon extension={getFileExtension(file.name)} />
                      <div>
                          <p className="font-semibold text-gray-800 truncate max-w-xs">{file.name}</p>
                          <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                  </div>
                  <button onClick={handleReset} className="text-gray-500 hover:text-red-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
              </div>

              {(conversionState === 'idle' && availableFormats.length > 0) && (
                <div className="mt-8 flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                  <span className="font-semibold">Analyze and output as:</span>
                  <select
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value)}
                    className="border border-gray-300 rounded-lg p-3 w-full md:w-auto focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {availableFormats.map(format => (
                      <option key={format} value={format}>{format}</option>
                    ))}
                  </select>
                  <button onClick={handleConvert} className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-12 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 duration-300 shadow-lg">
                    Convert
                  </button>
                </div>
              )}

              {conversionState === 'processing' && (
                <div className="mt-8 text-center">
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <ProcessingIcon />
                        <p className="text-xl font-semibold text-gray-700">{statusText}</p>
                    </div>
                     <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full animate-pulse"></div>
                    </div>
                </div>
              )}

              {conversionState === 'success' && (
                <div className="mt-8 text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-xl font-semibold text-green-600">Conversion Successful!</p>
                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <button onClick={handleDownload} className="w-full md:w-auto bg-green-600 text-white font-bold py-3 px-12 rounded-lg hover:bg-green-700 transition-colors shadow-md flex items-center justify-center space-x-2">
                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                             <span>Download .TXT</span>
                        </button>
                        <button onClick={handleReset} className="w-full md:w-auto bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-lg hover:bg-gray-300 transition-colors">
                            Convert another file
                        </button>
                    </div>
                </div>
              )}
                
              {conversionState === 'error' && (
                 <div className="mt-8 text-center bg-red-50 border border-red-200 p-6 rounded-lg">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <p className="text-xl font-semibold text-red-600">Conversion Failed</p>
                    </div>
                     <p className="text-red-700 mb-6">{statusText}</p>
                    <button onClick={handleReset} className="w-full md:w-auto bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 transition-colors">
                        Try Again
                    </button>
                </div>
              )}
            </div>
          )}
          <div className="mt-6 text-center text-sm text-gray-500">
            Supports AI analysis for PDF, JPG, PNG, and WEBP files.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConversionTool;