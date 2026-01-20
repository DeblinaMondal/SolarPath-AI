import React, { useState } from 'react';
import { UserData } from '../types';
import { Sun, DollarSign, MapPin, Maximize, BatteryCharging, Home } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserData>({
    location: '',
    roofArea: 500,
    monthlyBill: 150,
    currency: '$',
    budget: 15000,
    roofType: 'sloped',
    energyConsumptionKwh: 0,
  });

  const CURRENCIES = [
    { label: 'USD ($)', value: '$' },
    { label: 'EUR (€)', value: '€' },
    { label: 'GBP (£)', value: '£' },
    { label: 'JPY (¥)', value: '¥' },
    { label: 'INR (₹)', value: '₹' },
    { label: 'AUD (A$)', value: 'A$' },
    { label: 'CAD (C$)', value: 'C$' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'location' || name === 'roofType' || name === 'currency' ? value : Number(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="bg-emerald-600 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Sun className="h-6 w-6 text-yellow-300" />
          Solar Feasibility Wizard
        </h2>
        <p className="text-emerald-100 mt-2">
          Enter your property details below to get a comprehensive AI-powered solar analysis.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        
        {/* Location & Currency Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3 space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-600" /> Location / City
            </label>
            <input
              type="text"
              name="location"
              required
              placeholder="e.g., Phoenix, Arizona"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-600" /> Currency
            </label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
            >
              {CURRENCIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Roof Area */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <Maximize className="h-4 w-4 text-emerald-600" /> Available Roof Area (sq ft)
            </label>
            <input
              type="number"
              name="roofArea"
              min="50"
              required
              value={formData.roofArea}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          {/* Roof Type */}
          <div className="space-y-2">
             <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <Home className="h-4 w-4 text-emerald-600" /> Roof Type
            </label>
            <select
              name="roofType"
              value={formData.roofType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
            >
              <option value="sloped">Sloped (Standard)</option>
              <option value="flat">Flat</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* Monthly Bill */}
           <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-600" /> Avg. Monthly Electric Bill
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">{formData.currency}</span>
              <input
                type="number"
                name="monthlyBill"
                min="0"
                required
                value={formData.monthlyBill}
                onChange={handleChange}
                className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <BatteryCharging className="h-4 w-4 text-emerald-600" /> Max Installation Budget
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">{formData.currency}</span>
              <input
                type="number"
                name="budget"
                min="1000"
                required
                value={formData.budget}
                onChange={handleChange}
                className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl text-white font-semibold text-lg transition-all transform hover:scale-[1.01] shadow-lg
            ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800'}
          `}
        >
          {isLoading ? 'Analyzing Potential...' : 'Calculate Solar Potential'}
        </button>
      </form>
    </div>
  );
};

export default InputForm;