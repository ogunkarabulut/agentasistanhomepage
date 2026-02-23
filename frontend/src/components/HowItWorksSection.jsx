import React from 'react';
import { stepsData } from '../data/mock';

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#F8FAFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
            Süreç
          </span>
          <h2 className="heading-1 mb-4">{stepsData.title}</h2>
          <p className="body-medium text-gray-600 max-w-2xl mx-auto">
            Basit ve etkili bir süreçle AI çözümlerinizi hayata geçiriyoruz.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stepsData.steps.map((step, index) => (
              <div key={step.id} className="relative">
                <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full border border-gray-100 group">
                  {/* Step Number */}
                  <div className="mb-6">
                    <span className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="heading-3 mb-3 group-hover:text-purple-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="body-small text-gray-600">
                    {step.description}
                  </p>

                  {/* Progress Indicator */}
                  <div className="mt-6 flex items-center gap-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          i <= index
                            ? 'bg-gradient-to-r from-blue-400 to-purple-500'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;