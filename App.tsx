import React, { useRef, useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ConversionTool from './components/ConversionTool';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import ConversionHistorySection from './components/ConversionHistorySection';

export interface ConversionHistoryItem {
  id: string;
  originalFilename: string;
  outputFormat: string;
  timestamp: number;
  originalFileExtension: string;
}

const getFileExtension = (filename: string) => {
    return filename.split('.').pop()?.toUpperCase() || '';
}

const App: React.FC = () => {
  const conversionToolRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

  useEffect(() => {
      try {
          const storedHistory = localStorage.getItem('conversionHistory');
          if (storedHistory) {
              setHistory(JSON.parse(storedHistory));
          }
      } catch (error) {
          console.error("Failed to parse conversion history from localStorage:", error);
          localStorage.removeItem('conversionHistory');
      }
  }, []);

  const updateHistory = (newHistory: ConversionHistoryItem[]) => {
      setHistory(newHistory);
      localStorage.setItem('conversionHistory', JSON.stringify(newHistory));
  };

  const handleConversionComplete = (originalFile: File, outputFormat: string) => {
      const newItem: ConversionHistoryItem = {
          id: crypto.randomUUID(),
          originalFilename: originalFile.name,
          outputFormat: outputFormat,
          timestamp: Date.now(),
          originalFileExtension: getFileExtension(originalFile.name),
      };
      // Add to the beginning of the array and limit history to the last 20 items
      updateHistory([newItem, ...history].slice(0, 20));
  };

  const handleClearHistory = () => {
      updateHistory([]);
  };

  const scrollToConversionTool = () => {
    conversionToolRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 text-gray-800 font-sans">
      <Header />
      <main>
        <HeroSection onUploadClick={scrollToConversionTool} />
        <div ref={conversionToolRef} className="pt-20 -mt-20">
          <ConversionTool onConversionComplete={handleConversionComplete} />
        </div>
        <ConversionHistorySection history={history} onClearHistory={handleClearHistory} />
        <FeaturesSection />
        <HowItWorksSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;