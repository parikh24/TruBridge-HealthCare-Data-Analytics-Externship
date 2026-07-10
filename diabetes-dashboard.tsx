import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell, PieChart, Pie } from 'recharts';
import { Activity, DollarSign, Heart, Users, TrendingUp, Shield, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('recommendations');

  // Data from JSON
  const prevalenceData = [
    { status: 'No Diabetes', percent: 85, color: '#3B82F6' },
    { status: 'Prediabetes', percent: 7, color: '#F59E0B' },
    { status: 'Diabetes', percent: 8, color: '#EF4444' }
  ];

  const bmiData = [
    { class: 'No Diabetes', bmi: 26.0 },
    { class: 'Prediabetes', bmi: 29.0 },
    { class: 'Diabetes', bmi: 31.5 }
  ];

  const activityData = [
    { category: 'Active', 'No Diabetes': 80, 'Diabetes': 60 },
    { category: 'Not Active', 'No Diabetes': 20, 'Diabetes': 40 }
  ];

  const smokingData = [
    { category: 'Current Smoker', 'No Diabetes': 19, 'Diabetes': 22 },
    { category: 'Former Smoker', 'No Diabetes': 24, 'Diabetes': 30 },
    { category: 'Never Smoked', 'No Diabetes': 57, 'Diabetes': 48 }
  ];

  const incomeData = [
    { bracket: '< $15k', prevalence: 12 },
    { bracket: '$15k–$35k', prevalence: 9 },
    { bracket: '$35k–$50k', prevalence: 6 },
    { bracket: '$50k+', prevalence: 4 }
  ];

  const accessData = [
    { metric: 'Healthcare Coverage', percent: 94.6 },
    { metric: 'Cost Barriers', percent: 9.3 }
  ];

  const bmiRiskData = [
    { bmi: 15, probability: 0.06 },
    { bmi: 20, probability: 0.08 },
    { bmi: 25, probability: 0.11 },
    { bmi: 30, probability: 0.15 },
    { bmi: 35, probability: 0.24 },
    { bmi: 40, probability: 0.40 },
    { bmi: 45, probability: 0.55 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}${entry.unit || '%'}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const Section = ({ id, icon: Icon, title, children, active }) => (
    <div className={`mb-8 p-6 rounded-lg border-2 transition-all duration-200 ${
      active ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
    }`}>
      <div className="flex items-center mb-4">
        <Icon className="w-6 h-6 mr-3 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </div>
  );

  const sections = [
    { id: 'recommendations', icon: TrendingUp, title: 'Final Recommendations' },
    { id: 'overview', icon: Users, title: 'Dataset Overview' },
    { id: 'behavioral', icon: Activity, title: 'Behavioral Risk Factors' },
    { id: 'socioeconomic', icon: DollarSign, title: 'Socioeconomic Factors' },
    { id: 'access', icon: Shield, title: 'Access to Care' },
    { id: 'prevalence', icon: Heart, title: 'Risk Analysis' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Diabetes Health Indicators Dashboard
          </h1>
          <p className="text-gray-600">CDC BRFSS 2015 Analysis • 253,680 U.S. Adults</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation */}
        <div className="flex flex-wrap gap-4 mb-8">
          {sections.map(({ id, icon: Icon, title }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                activeSection === id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {title}
            </button>
          ))}
        </div>

        {/* Final Recommendations */}
        {activeSection === 'recommendations' && (
          <Section id="recommendations" icon={TrendingUp} title="Final Recommendations" active>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-100 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-blue-900">1. Target BMI Reduction</h3>
                <p className="text-blue-800">
                  Focus interventions on adults with BMI >30. Diabetes risk increases dramatically with obesity, 
                  rising from 11% at BMI 25 to 40% at BMI 40.
                </p>
              </div>
              <div className="bg-green-100 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-green-900">2. Promote Physical Activity</h3>
                <p className="text-green-800">
                  Address the 40% physical inactivity rate among diabetics vs. 20% in healthy adults. 
                  Community exercise programs show significant prevention potential.
                </p>
              </div>
              <div className="bg-purple-100 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-purple-900">3. Income-Targeted Support</h3>
                <p className="text-purple-800">
                  Prioritize low-income populations where diabetes prevalence is 3x higher (&lt;$15k: 12% vs $50k+: 4%). 
                  Address both access and prevention barriers.
                </p>
              </div>
            </div>
          </Section>
        )}

        {/* Dataset Overview */}
        {activeSection === 'overview' && (
          <Section id="overview" icon={Users} title="Dataset Overview" active>
            <div className="h-80 mb-4">
              <p className="text-sm text-gray-600 mb-4">Distribution of diabetes status across 253,680 U.S. adults</p>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={prevalenceData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="percent"
                    label={({ status, percent }) => `${status}: ${percent}%`}
                  >
                    {prevalenceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <p className="text-gray-700">
              The dataset reveals that 15% of U.S. adults have diabetes or prediabetes, representing over 38 million Americans. 
              This substantial burden underscores the critical need for targeted prevention strategies across multiple risk factors 
              to address this growing public health challenge.
            </p>
          </Section>
        )}

        {/* Behavioral Risk Factors */}
        {activeSection === 'behavioral' && (
          <Section id="behavioral" icon={Activity} title="Behavioral Risk Factors" active>
            <div className="space-y-8">
              {/* BMI Data */}
              <div>
                <div className="h-64 mb-4">
                  <p className="text-sm text-gray-600 mb-4">Median BMI increases significantly with diabetes progression</p>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bmiData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="class" />
                      <YAxis domain={[20, 35]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="bmi" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-gray-700 mb-6">
                  BMI serves as a primary diabetes risk indicator, with median values rising from 26.0 (healthy) to 31.5 (diabetic). 
                  Weight management programs targeting BMI reduction should be prioritized in diabetes prevention initiatives.
                </p>
              </div>

              {/* Physical Activity */}
              <div>
                <div className="h-64 mb-4">
                  <p className="text-sm text-gray-600 mb-4">Physical inactivity doubles among adults with diabetes</p>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="No Diabetes" fill="#3B82F6" />
                      <Bar dataKey="Diabetes" fill="#EF4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-gray-700 mb-6">
                  The stark difference in activity levels (80% vs 60% active) demonstrates a clear intervention opportunity. 
                  Community-based exercise programs could significantly impact both prevention and management of diabetes.
                </p>
              </div>

              {/* Smoking */}
              <div>
                <div className="h-64 mb-4">
                  <p className="text-sm text-gray-600 mb-4">Smoking patterns differ between diabetes groups</p>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={smokingData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="No Diabetes" fill="#3B82F6" />
                      <Bar dataKey="Diabetes" fill="#EF4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-gray-700">
                  While smoking shows weaker associations than BMI or activity, diabetic adults are more likely to be former smokers (30% vs 24%). 
                  Smoking cessation programs remain important as part of comprehensive diabetes care.
                </p>
              </div>
            </div>
          </Section>
        )}

        {/* Socioeconomic Factors */}
        {activeSection === 'socioeconomic' && (
          <Section id="socioeconomic" icon={DollarSign} title="Socioeconomic Factors" active>
            <div className="h-80 mb-4">
              <p className="text-sm text-gray-600 mb-4">Diabetes prevalence decreases dramatically with higher income levels</p>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bracket" />
                  <YAxis domain={[0, 15]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="prevalence" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-gray-700">
              Income represents one of the strongest social determinants of diabetes risk, with a 3-fold difference between 
              lowest and highest income groups (12% vs 4%). This gradient reflects complex interactions between food access, 
              healthcare utilization, stress, and environmental factors that require comprehensive policy interventions.
            </p>
            <div className="mt-4 p-4 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> Future analyses should examine education levels as an additional socioeconomic factor, 
                as educational attainment often correlates with health literacy and preventive care engagement.
              </p>
            </div>
          </Section>
        )}

        {/* Access to Care */}
        {activeSection === 'access' && (
          <Section id="access" icon={Shield} title="Access to Care" active>
            <div className="h-80 mb-4">
              <p className="text-sm text-gray-600 mb-4">Healthcare coverage is high, but cost barriers persist for 1 in 10 adults</p>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accessData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="metric" type="category" width={120} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="percent" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-gray-700">
              While insurance coverage reaches 95%, nearly 10% of adults still face cost-related barriers to medical care. 
              These access gaps disproportionately affect diabetes prevention and management, particularly among lower-income populations. 
              Targeted financial assistance programs and sliding-fee clinics could address these persistent barriers.
            </p>
          </Section>
        )}

        {/* Risk Analysis */}
        {activeSection === 'prevalence' && (
          <Section id="prevalence" icon={Heart} title="Risk Analysis" active>
            <div className="h-80 mb-4">
              <p className="text-sm text-gray-600 mb-4">Diabetes probability increases exponentially with BMI (Logistic Regression Model, AUC = 0.78)</p>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bmiRiskData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bmi" domain={[15, 45]} label={{ value: 'BMI', position: 'insideBottom', offset: -10 }} />
                  <YAxis domain={[0, 0.6]} label={{ value: 'Diabetes Probability', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    content={<CustomTooltip />}
                    formatter={(value) => [`${(value * 100).toFixed(1)}%`, 'Probability']}
                  />
                  <Line type="monotone" dataKey="probability" stroke="#EF4444" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-gray-700">
              The exponential risk curve demonstrates why BMI-focused interventions are critical for diabetes prevention. 
              Risk more than doubles between BMI 30-35, highlighting obesity as the primary modifiable risk factor. 
              Early intervention programs targeting adults with BMI 25-30 could prevent progression to higher-risk categories.
            </p>
          </Section>
        )}

        {/* Next Steps */}
        <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start">
            <AlertCircle className="w-6 h-6 text-blue-600 mr-3 mt-1" />
            <div>
              <h3 className="font-bold text-lg text-blue-900 mb-2">Next Steps</h3>
              <p className="text-blue-800">
                Pilot targeted diabetes prevention programs in 3 urban communities over 24 months, focusing on BMI reduction, 
                physical activity promotion, and income-adjusted support services. Track key performance indicators: 
                average BMI change, physical activity participation rates, and diabetes incidence to measure intervention effectiveness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;