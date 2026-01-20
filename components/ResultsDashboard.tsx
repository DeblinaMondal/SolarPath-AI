import React from 'react';
import { SolarAssessment, UserData } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine
} from 'recharts';
import { CheckCircle, AlertTriangle, Leaf, Zap, DollarSign, Box } from 'lucide-react';

interface ResultsDashboardProps {
  data: SolarAssessment;
  userData: UserData;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data, userData, onReset }) => {
  const chartData = [
    { name: 'Current', bill: userData.monthlyBill },
    { name: 'With Solar', bill: data.financial.monthlyBillAfterSolar },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      
      {/* Header / Feasibility Banner */}
      <div className={`rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6
        ${data.isFeasible ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : 'bg-gradient-to-r from-orange-500 to-red-500'}`}>
        <div>
          <div className="flex items-center gap-3 mb-2">
            {data.isFeasible ? (
              <CheckCircle className="h-8 w-8 text-white" />
            ) : (
              <AlertTriangle className="h-8 w-8 text-white" />
            )}
            <h2 className="text-3xl font-bold">
              {data.isFeasible ? 'Excellent Candidate' : 'Challenging Candidate'}
            </h2>
          </div>
          <p className="text-emerald-50 text-lg max-w-2xl opacity-90">
            {data.summary}
          </p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[150px]">
          <div className="text-sm font-medium uppercase tracking-wider opacity-80">Feasibility</div>
          <div className="text-4xl font-bold">{data.feasibilityScore}/100</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Stats Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* System Config Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Box className="h-5 w-5 text-emerald-600" />
              Recommended Configuration
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="text-slate-500 text-sm">System Size</div>
                <div className="text-2xl font-bold text-slate-800">{data.system.recommendedSizeKw} kW</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="text-slate-500 text-sm">Panel Count</div>
                <div className="text-2xl font-bold text-slate-800">{data.system.panelCount}</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl col-span-2 md:col-span-2">
                 <div className="text-slate-500 text-sm">Panel Type</div>
                 <div className="text-xl font-bold text-slate-800">{data.system.panelType} ({data.system.panelWattage}W)</div>
              </div>
            </div>
          </div>

          {/* Financial Analysis */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
             <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-emerald-600" />
              Financial Outlook
            </h3>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="h-64 w-full md:w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${userData.currency}${value}`} />
                    <Tooltip 
                      formatter={(value: number) => [`${userData.currency}${value}`, 'Monthly Bill']}
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    />
                    <Bar dataKey="bill" radius={[4, 4, 0, 0]} barSize={60}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#94a3b8' : '#10b981'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="w-full md:w-1/2 space-y-4">
                 <div className="flex justify-between items-center p-3 border-b border-slate-100">
                    <span className="text-slate-600">Est. Installation Cost</span>
                    <span className="font-bold text-slate-900">{userData.currency}{data.financial.estimatedSystemCost.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center p-3 border-b border-slate-100">
                    <span className="text-slate-600">Yearly Savings</span>
                    <span className="font-bold text-emerald-600">+{userData.currency}{data.financial.yearlySavings.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center p-3 border-b border-slate-100">
                    <span className="text-slate-600">ROI / Payback</span>
                    <span className="font-bold text-slate-900">{data.financial.roiYears} Years</span>
                 </div>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           
           {/* Environmental Impact */}
           <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
             <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <Leaf className="h-5 w-5 text-emerald-600" />
                Planet Impact
             </h3>
             <div className="space-y-4">
               <div>
                 <div className="text-3xl font-bold text-emerald-700">{data.environmental.co2OffsetTonsPerYear} tons</div>
                 <div className="text-emerald-600 text-sm">CO2 Offset / Year</div>
               </div>
               <div className="h-px bg-emerald-200"></div>
               <div>
                 <div className="text-3xl font-bold text-emerald-700">{data.environmental.equivalentTreesPlanted}</div>
                 <div className="text-emerald-600 text-sm">Equivalent Trees Planted</div>
               </div>
             </div>
           </div>

           {/* Tips & Precautions */}
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                Expert Guidance
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-2 uppercase tracking-wide">Precautions</h4>
                  <ul className="space-y-2">
                    {data.precautions.slice(0, 3).map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex gap-2">
                        <span className="text-amber-500 mt-0.5">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-2 uppercase tracking-wide">Pro Tips</h4>
                  <ul className="space-y-2">
                    {data.tips.slice(0, 3).map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex gap-2">
                        <span className="text-emerald-500 mt-0.5">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
           </div>

           <button 
             onClick={onReset}
             className="w-full py-3 px-4 bg-white border border-slate-300 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
           >
             Analyze Another Property
           </button>

        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
