// File: frontend/src/pages/ROICalculator.jsx
import React, { useState } from "react";
import { 
  Calculator, TrendingUp, Clock, Users, DollarSign, 
  Zap, Target, ArrowRight, CheckCircle, MessageCircle
} from "lucide-react";
import CTAButton from "@/components/CTAButton";

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    employees: 5,
    hourlyRate: 25,
    hoursPerWeek: 10,
    implementationCost: 5000,
    monthlyCost: 500
  });

  const [results, setResults] = useState(null);

  const calculateROI = () => {
    const weeklySavings = inputs.employees * inputs.hourlyRate * inputs.hoursPerWeek;
    const monthlySavings = weeklySavings * 4.33; // Average weeks per month
    const annualSavings = monthlySavings * 12;
    const annualCosts = inputs.implementationCost + (inputs.monthlyCost * 12);
    const netSavings = annualSavings - annualCosts;
    const roi = ((netSavings / annualCosts) * 100);
    const paybackMonths = inputs.implementationCost / (monthlySavings - inputs.monthlyCost);

    setResults({
      weeklySavings,
      monthlySavings,
      annualSavings,
      annualCosts,
      netSavings,
      roi,
      paybackMonths
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const quickStats = [
    { icon: Users, label: "Avg. Time Saved", value: "40%" },
    { icon: TrendingUp, label: "Avg. ROI", value: "320%" },
    { icon: Clock, label: "Avg. Payback", value: "6 months" },
    { icon: Zap, label: "Client Success Rate", value: "94%" }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            ROI Calculator
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Calculate the potential time and cost savings from implementing AI automation in your business. Get instant results with our interactive calculator.
          </p>
        </header>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {quickStats.map(stat => (
            <div key={stat.label} className="text-center p-6 rounded-2xl border-2 hover:shadow-lg transition-all" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center" 
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <stat.icon size={24} color="white" />
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Calculator */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Input Form */}
          <div className="rounded-2xl border-2 p-8" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--medium-brown)' }}>
                <Calculator size={24} color="white" />
              </div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Your Business Details</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Number of Employees
                </label>
                <input
                  type="number"
                  min="1"
                  value={inputs.employees}
                  onChange={(e) => setInputs(prev => ({ ...prev, employees: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                  style={{ 
                    borderColor: 'var(--light-brown)',
                    backgroundColor: 'var(--white)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Average Hourly Rate ($)
                </label>
                <input
                  type="number"
                  min="1"
                  value={inputs.hourlyRate}
                  onChange={(e) => setInputs(prev => ({ ...prev, hourlyRate: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                  style={{ 
                    borderColor: 'var(--light-brown)',
                    backgroundColor: 'var(--white)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Hours Spent on Manual Tasks (per employee/week)
                </label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={inputs.hoursPerWeek}
                  onChange={(e) => setInputs(prev => ({ ...prev, hoursPerWeek: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                  style={{ 
                    borderColor: 'var(--light-brown)',
                    backgroundColor: 'var(--white)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Estimated Implementation Cost ($)
                </label>
                <input
                  type="number"
                  min="1000"
                  value={inputs.implementationCost}
                  onChange={(e) => setInputs(prev => ({ ...prev, implementationCost: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                  style={{ 
                    borderColor: 'var(--light-brown)',
                    backgroundColor: 'var(--white)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Monthly Maintenance Cost ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={inputs.monthlyCost}
                  onChange={(e) => setInputs(prev => ({ ...prev, monthlyCost: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none transition-all"
                  style={{ 
                    borderColor: 'var(--light-brown)',
                    backgroundColor: 'var(--white)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
                />
              </div>

              <CTAButton
                label="Calculate ROI"
                onClick={calculateROI}
                variant="dark"
                size="lg"
                fullWidth
              />
            </div>
          </div>

          {/* Results */}
          <div className="rounded-2xl border-2 p-8" style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl" style={{ backgroundColor: 'var(--medium-brown)' }}>
                <TrendingUp size={24} color="white" />
              </div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Your ROI Results</h2>
            </div>

            {results ? (
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 rounded-xl border-2" style={{ borderColor: 'var(--light-brown)' }}>
                    <div className="text-2xl font-bold text-green-600">{results.roi.toFixed(0)}%</div>
                    <div className="text-sm" style={{ color: 'var(--text-light)' }}>Annual ROI</div>
                  </div>
                  <div className="text-center p-4 rounded-xl border-2" style={{ borderColor: 'var(--light-brown)' }}>
                    <div className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {results.paybackMonths.toFixed(1)}
                    </div>
                    <div className="text-sm" style={{ color: 'var(--text-light)' }}>Months to Payback</div>
                  </div>
                </div>

                {/* Savings Breakdown */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>Weekly Savings:</span>
                    <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {formatCurrency(results.weeklySavings)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>Monthly Savings:</span>
                    <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {formatCurrency(results.monthlySavings)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>Annual Savings:</span>
                    <span className="font-bold text-green-600">
                      {formatCurrency(results.annualSavings)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg" style={{ backgroundColor: 'var(--light-brown)' }}>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>Annual Costs:</span>
                    <span className="font-bold text-red-600">
                      -{formatCurrency(results.annualCosts)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-lg border-2" 
                       style={{ borderColor: 'var(--medium-brown)', backgroundColor: 'var(--medium-brown)' }}>
                    <span className="font-bold text-white">Net Annual Savings:</span>
                    <span className="font-bold text-white text-xl">
                      {formatCurrency(results.netSavings)}
                    </span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="space-y-3 pt-4">
                  <h4 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Additional Benefits:</h4>
                  <div className="space-y-2">
                    {[
                      "Increased employee productivity",
                      "Reduced human error",
                      "Improved customer satisfaction",
                      "Better data accuracy",
                      "Faster response times"
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle size={16} style={{ color: 'var(--medium-brown)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-light)' }}>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Calculator className="mx-auto mb-4" size={48} style={{ color: 'var(--text-light)' }} />
                <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Enter Your Details
                </h3>
                <p style={{ color: 'var(--text-light)' }}>
                  Fill out the form to see your personalized ROI calculation
                </p>
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--medium-brown)' }}>
              <MessageCircle size={32} color="white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>
              Ready to Turn These Savings Into Reality?
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Get a detailed automation proposal tailored to your specific business needs and see exactly how we can help you achieve these results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton
                label="Get Custom Proposal"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <CTAButton
                label="View Case Studies"
                to="/case-studies"
                variant="light"
                size="lg"
                useNavLink
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Clock size={16} />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <Target size={16} />
                <span>Custom solution</span>
              </div>
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--text-light)' }}>
                <DollarSign size={16} />
                <span>Fixed pricing</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}