import React, { useState } from 'react';

const faqData = [
  {
    question: "Is ConvertPro Free completely free to use?",
    answer: "Yes, our service is 100% free with no hidden charges. You can convert as many files as you want without any registration."
  },
  {
    question: "What is the maximum file size I can upload?",
    answer: "Currently, we support file sizes up to 100 MB. We are working on increasing this limit in the near future."
  },
  {
    question: "Are my uploaded files secure?",
    answer: "Absolutely. We prioritize your privacy and security. All files are transferred over a secure SSL connection and are permanently deleted from our servers after 2 hours."
  },
  {
    question: "Which file formats are supported?",
    answer: "We support a wide range of formats, including documents (PDF, DOCX, PPTX), images (JPG, PNG, GIF), audio (MP3, WAV), and video (MP4, AVI, MOV). If you have a format we don't support, let us know!"
  }
];

const AccordionItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void; }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-1 hover:bg-gray-50"
      >
        <span className="text-lg font-semibold text-gray-800">{question}</span>
        <svg
          className={`w-6 h-6 text-blue-600 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
            <div className="p-4 pt-0 text-gray-600">
              {answer}
            </div>
        </div>
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-600">Have questions? We have answers.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqData.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;