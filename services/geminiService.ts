import { GoogleGenAI, Type } from "@google/genai";
import { UserData, SolarAssessment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSolarPotential = async (userData: UserData): Promise<SolarAssessment> => {
  const prompt = `
    Act as a senior Solar Energy Consultant. Analyze the following user data for a potential solar panel installation.
    
    User Data:
    - Location: ${userData.location}
    - Available Roof Area: ${userData.roofArea} sq ft
    - Roof Type: ${userData.roofType}
    - Monthly Electricity Bill: ${userData.currency} ${userData.monthlyBill}
    - Estimated Monthly Consumption: ${userData.energyConsumptionKwh ? userData.energyConsumptionKwh + ' kWh' : 'Estimate based on bill ($0.15/kWh avg)'}
    - Maximum Budget: ${userData.currency} ${userData.budget}

    Task:
    1. Determine if solar is feasible based on area, budget, and energy needs.
    2. Calculate the optimal system size (kW) that fits within the roof area and budget.
    3. Recommend specific panel types (Monocrystalline vs Polycrystalline) suitable for the budget/efficiency needs.
    4. Estimate financial returns and environmental impact.
    5. Provide specific precautions based on the roof type and general solar constraints.

    Assume standard panel size is roughly 17.5 sq ft (1.6 sq meters) and wattage ranges from 350W to 450W.
    Assume average installation cost is roughly $2.50 - $3.50 per watt (adjust based on budget constraints).
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isFeasible: { type: Type.BOOLEAN },
          feasibilityScore: { type: Type.NUMBER, description: "0 to 100 score of how good of an idea this is" },
          summary: { type: Type.STRING, description: "A 2-sentence executive summary." },
          system: {
            type: Type.OBJECT,
            properties: {
              recommendedSizeKw: { type: Type.NUMBER },
              panelCount: { type: Type.NUMBER },
              panelType: { type: Type.STRING, description: "e.g., Monocrystalline PERC" },
              panelWattage: { type: Type.NUMBER },
              requiredAreaSqFt: { type: Type.NUMBER }
            }
          },
          financial: {
            type: Type.OBJECT,
            properties: {
              estimatedSystemCost: { type: Type.NUMBER },
              yearlySavings: { type: Type.NUMBER },
              roiYears: { type: Type.NUMBER },
              monthlyBillAfterSolar: { type: Type.NUMBER }
            }
          },
          environmental: {
            type: Type.OBJECT,
            properties: {
              co2OffsetTonsPerYear: { type: Type.NUMBER },
              equivalentTreesPlanted: { type: Type.NUMBER }
            }
          },
          precautions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate analysis");
  }

  return JSON.parse(response.text) as SolarAssessment;
};
