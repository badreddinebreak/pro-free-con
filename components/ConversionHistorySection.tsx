import React from 'react';
import { FileIcon } from './FileIcon';
import type { ConversionHistoryItem } from '../App';

interface ConversionHistorySectionProps {
  history: ConversionHistoryItem[];
  onClearHistory: () => void;
}

const formatTimestamp = (timestamp: number): string => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffSeconds < 60) return `${diffSeconds}s ago`;
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;

    return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

const ConversionHistorySection: React.FC<ConversionHistorySectionProps> = ({ history, onClearHistory }) => {
    if (history.length === 0) {
        return null; // Don't render the section if there's no history
    }

    return (
        <section className="py-20 bg-slate-100">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900">Conversion History</h2>
                    <button
                        onClick={onClearHistory}
                        className="text-sm font-semibold text-gray-600 hover:text-red-500 transition-colors"
                        aria-label="Clear conversion history"
                    >
                        Clear History
                    </button>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <ul className="space-y-4">
                        {history.map((item) => (
                            <li
                                key={item.id}
                                className="flex flex-col md:flex-row items-center justify-between p-4 bg-gray-50/70 rounded-lg border border-gray-200/80"
                            >
                                <div className="flex items-center gap-4 w-full md:w-auto mb-4 md:mb-0">
                                    <FileIcon extension={item.originalFileExtension} />
                                    <div className="flex-grow">
                                        <p className="font-semibold text-gray-800 truncate" title={item.originalFilename}>{item.originalFilename}</p>
                                        <p className="text-sm text-gray-500">{formatTimestamp(item.timestamp)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-gray-500">
                                    <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                    <span className="font-bold text-lg text-blue-600 bg-blue-100/50 px-3 py-1 rounded-md">{item.outputFormat}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ConversionHistorySection;