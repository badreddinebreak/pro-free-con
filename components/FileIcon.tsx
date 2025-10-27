import React from 'react';

export const FileIcon = ({ extension }: { extension: string }) => {
    const ext = extension.toLowerCase();
    // Fix: Use React.ReactElement instead of JSX.Element to explicitly reference React's types and avoid namespace errors.
    let icon: React.ReactElement;
    let colorClass: string;

    switch (ext) {
        case 'pdf':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9.5 15.5H7.5v-7h2a1.5 1.5 0 0 1 0 3H8.5v1h1a1.5 1.5 0 0 1 0 3zm4.5-1v-5h1.5v1H14v1h1v1h-1v2h-1.5zm3-5.5h-1.5v7h1.5a1.5 1.5 0 0 0 0-3H17v-1h1.5a1.5 1.5 0 0 0 0-3z"/>
                </svg>
            );
            colorClass = 'bg-red-500 text-white';
            break;
        case 'doc':
        case 'docx':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM13 18H7v-2h6v2zm0-4H7v-2h6v2zm3-4H7V8h9v2z"/>
                </svg>
            );
            colorClass = 'bg-blue-600 text-white';
            break;
        case 'xls':
        case 'xlsx':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM9 18H7v-2h2v2zm0-4H7v-2h2v2zm0-4H7V8h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V8h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
                </svg>
            );
            colorClass = 'bg-green-600 text-white';
            break;
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'webp':
        case 'gif':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                </svg>
            );
            colorClass = 'bg-purple-500 text-white';
            break;
        case 'mp4':
        case 'avi':
        case 'mov':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/>
                </svg>
            );
            colorClass = 'bg-orange-500 text-white';
            break;
        case 'mp3':
        case 'wav':
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                </svg>
            );
            colorClass = 'bg-pink-500 text-white';
            break;
        default:
            icon = (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/>
                </svg>
            );
            colorClass = 'bg-gray-500 text-white';
    }

    return (
        <div className={`w-14 h-16 rounded-lg ${colorClass} flex flex-col items-center justify-center p-1 shadow-md flex-shrink-0`}>
            {icon}
            <span className="text-xs font-bold tracking-wider uppercase mt-1">{extension}</span>
        </div>
    )
};