import React, { useState, useEffect } from 'react';
import { UserData, SolarAssessment } from './types';
import { analyzeSolarPotential } from './services/geminiService';
import InputForm from './components/InputForm';
import ResultsDashboard from './components/ResultsDashboard';
import { Sun, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<'input' | 'loading' | 'results'>('input');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [assessment, setAssessment] = useState<SolarAssessment | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const handleFormSubmit = async (data: UserData) => {
    setUserData(data);
    setStep('loading');
    setError(null);

    try {
      const result = await analyzeSolarPotential(data);
      setAssessment(result);
      setStep('results');
    } catch (err) {
      console.error(err);
      setError("We encountered an issue analyzing your data. Please check your API key or try again.");
      setStep('input');
    }
  };

  const handleReset = () => {
    setAssessment(null);
    setUserData(null);
    setStep('input');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Sun className="h-6 w-6 text-yellow-300" />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">SolarPath AI</span>
            </div>
            <div className="text-sm text-slate-500 hidden sm:block">
              Intelligent Installation Guidance
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          {step === 'input' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
                  Is Solar Right for You?
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Stop guessing. Let our AI analyze your roof geometry, local climate data, and energy habits to provide a professional-grade solar assessment in seconds.
                </p>
              </div>
              <InputForm onSubmit={handleFormSubmit} isLoading={false} />
            </div>
          )}

          {step === 'loading' && (
             <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
                  <Loader2 className="h-16 w-16 text-emerald-600 animate-spin relative z-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mt-8">Analyzing Solar Potential</h2>
                <div className="mt-4 space-y-2 text-center text-slate-500">
                  <p className="animate-pulse delay-75">Calculating roof irradiance...</p>
                  <p className="animate-pulse delay-150">Estimating photovoltaic output...</p>
                  <p className="animate-pulse delay-300">Computing financial returns...</p>
                </div>
             </div>
          )}

          {step === 'results' && assessment && userData && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
               <ResultsDashboard 
                 data={assessment} 
                 userData={userData} 
                 onReset={handleReset} 
               />
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} SolarPath AI. Estimates are for guidance only. Consult a certified installer for final quotes.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
