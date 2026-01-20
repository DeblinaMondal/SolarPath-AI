export interface UserData {
  location: string;
  roofArea: number; // in sq ft
  monthlyBill: number; // in currency
  currency: string;
  budget: number; // in currency
  roofType: 'flat' | 'sloped';
  energyConsumptionKwh: number; // Optional, can be estimated from bill
}

export interface SolarAssessment {
  isFeasible: boolean;
  feasibilityScore: number; // 0-100
  summary: string;
  system: {
    recommendedSizeKw: number;
    panelCount: number;
    panelType: string;
    panelWattage: number;
    requiredAreaSqFt: number;
  };
  financial: {
    estimatedSystemCost: number;
    yearlySavings: number;
    roiYears: number;
    monthlyBillAfterSolar: number;
  };
  environmental: {
    co2OffsetTonsPerYear: number;
    equivalentTreesPlanted: number;
  };
  precautions: string[];
  tips: string[];
}
