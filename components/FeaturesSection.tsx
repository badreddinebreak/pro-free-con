import React from 'react';

// Fix: Use React.ReactElement instead of JSX.Element to explicitly reference React's types and avoid namespace errors.
const FeatureCard: React.FC<{ icon: React.ReactElement; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg text-center transform hover:-translate-y-3 transition-transform duration-300 hover:shadow-2xl">
      <div className="text-blue-600 w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-blue-100 rounded-2xl">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </div>
  );
};

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900">Why Choose ConvertPro Free?</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the next generation of file conversion, built for superior results.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          <FeatureCard
            icon={
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.37294 12.3338C9.66094 12.6118 10.0389 12.7788 10.4399 12.7788C10.8409 12.7788 11.2189 12.6118 11.5069 12.3338L14.4379 9.4918C14.8699 9.0718 15.0009 8.4418 14.8149 7.8688C14.6289 7.2958 14.1509 6.8488 13.5529 6.6998L10.4399 5.9528L9.69294 9.0658C9.54494 9.6638 9.99194 10.2618 10.5899 10.4098C11.1879 10.5578 11.7859 10.1118 11.9339 9.5138L12.3169 8.0198L12.9239 8.1888C13.1119 8.2418 13.2619 8.3908 13.3149 8.5788C13.3679 8.7668 13.2989 8.9698 13.1499 9.1098L10.2189 11.9518C10.1259 12.0408 9.98294 12.0408 9.88994 11.9518C9.79694 11.8628 9.79694 11.7198 9.88994 11.6268L12.0159 9.5898L9.97894 7.4638C9.88594 7.3748 9.74294 7.3748 9.64994 7.4638C9.55694 7.5528 9.55694 7.6958 9.64994 7.7888L11.6869 9.9148L9.37294 12.3338Z" fill="currentColor"/>
                    <path d="M19.9829 13.3859C19.8669 13.2389 19.6839 13.1709 19.4999 13.2089L13.1709 14.3909L11.9899 8.0609C11.9519 7.8779 11.8839 7.6939 11.7369 7.5779C11.5899 7.4619 11.4059 7.3939 11.2229 7.3559C10.0279 7.0989 8.8149 7.4329 7.9539 8.2939C6.7179 9.5299 6.5409 11.4189 7.4929 12.8949L4.1059 16.2819C3.1239 15.6579 2.0189 15.7509 1.1519 16.6179C-0.0311 17.8009 -0.3831 19.6419 0.5179 21.2049C1.4189 22.7679 3.2599 23.4839 4.8229 22.5829C5.6899 22.1159 6.2299 21.2319 6.2629 20.2819L9.6499 6.8379C9.7579 6.3689 10.0639 5.9529 10.4399 5.6649C10.8159 5.3769 11.2519 5.2289 11.6999 5.2479L18.6369 5.4359C19.1059 5.4489 19.5449 5.6499 19.8519 5.9899C20.1589 6.3299 20.3069 6.7779 20.2679 7.2349L19.0869 20.6789C19.0539 21.1289 18.8419 21.5459 18.5029 21.8269C18.1639 22.1079 17.7279 22.2479 17.2889 22.2229C15.7259 22.1299 14.3769 20.9169 14.1399 19.3539L13.9119 17.7879L16.4179 17.3169C16.8989 17.2239 17.3149 16.8889 17.5149 16.4419C17.7149 15.9939 17.6779 15.4719 17.4199 15.0399L14.7109 10.1509L18.2889 11.0119L19.9829 13.3859Z" fill="currentColor"/>
                </svg>
            }
            title="Blazing Fast Speed"
          >
            Our powerful servers convert your files in seconds, so you don't have to wait.
          </FeatureCard>
          <FeatureCard
            icon={
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path opacity="0.4" d="M16.32 10.4399L12.63 14.1299C12.28 14.4799 11.72 14.4799 11.37 14.1299L7.68 10.4399C7.33 10.0899 7.33 9.5299 7.68 9.1799C8.03 8.8299 8.59 8.8299 8.94 9.1799L12 12.2399L15.06 9.1799C15.41 8.8299 15.97 8.8299 16.32 9.1799C16.67 9.5299 16.67 10.0899 16.32 10.4399Z" fill="currentColor"/>
                    <path d="M21 11.5C21 16.75 17.16 20.29 12.52 21.86C12.2 21.96 11.8 21.96 11.48 21.86C6.84 20.29 3 16.75 3 11.5V6.73C3 5.92 3.45 5.18 4.14 4.81L10.14 1.55C11.31 0.94 12.69 0.94 13.86 1.55L19.86 4.81C20.55 5.18 21 5.92 21 6.73V11.5Z" fill="currentColor"/>
                </svg>
            }
            title="Total Privacy & Security"
          >
            We care about your privacy. All uploaded files are automatically deleted from our servers after 2 hours.
          </FeatureCard>
          <FeatureCard
            icon={
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect>
                    <path d="M9 2v4M15 2v4M9 22v-4M15 22v-4M2 9h4M2 15h4M22 9h-4M22 15h-4M9 15h6M12 9v3"></path>
                </svg>
            }
            title="Intelligent Analysis"
          >
            Leverage Google's powerful AI to analyze your documents and images. Extract summaries and descriptions in seconds.
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;