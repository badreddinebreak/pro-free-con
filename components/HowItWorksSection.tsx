import React from 'react';

const StepCard: React.FC<{ number: number; title: string; description: string; isLast?: boolean }> = ({ number, title, description, isLast = false }) => {
  return (
    <div className="relative pl-16">
        {!isLast && <div className="absolute left-[22px] top-12 bottom-0 w-0.5 bg-blue-200"></div>}
        <div className="absolute left-0 top-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl flex items-center justify-center text-xl font-bold z-10 shadow-lg">
                {number}
            </div>
        </div>
        <div className="pt-2">
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
            <p className="text-gray-600 mt-1">{description}</p>
        </div>
    </div>
  );
};

const HowItWorksSection: React.FC = () => {
  const steps = [
    { number: 1, title: "Upload Your File", description: "Drag and drop your file or click to browse from your device." },
    { number: 2, title: "Choose Output Format", description: "Select the desired format you want to convert your file into." },
    { number: 3, title: "Click 'Convert'", description: "Our AI tool will instantly begin processing and converting your file." },
    { number: 4, title: "Download Your File", description: "Once finished, your new file will be ready for immediate download." },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900">How It Works</h2>
          <p className="mt-4 text-lg text-gray-600">Convert your files in four simple steps.</p>
        </div>
        <div className="max-w-2xl mx-auto grid grid-cols-1 gap-12">
            {steps.map((step, index) => (
                <StepCard
                    key={step.number}
                    number={step.number}
                    title={step.title}
                    description={step.description}
                    isLast={index === steps.length - 1}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;