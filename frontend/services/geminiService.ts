
import { GoogleGenAI } from "@google/genai";
import { PROFIT_LOSS_DATA } from '../constants';

const getBusinessInsights = async (): Promise<string> => {
    // Note: The API key is sourced from `process.env.API_KEY`, which is assumed to be set in the deployment environment.
    if (!process.env.API_KEY) {
        // In a real app, you might want to handle this more gracefully.
        // For this example, we'll throw an error to be caught by the component.
        throw new Error("API_KEY environment variable not set.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Format the P&L data for the prompt
    const dataSummary = PROFIT_LOSS_DATA.map(d => `${d.name}: ${d.value}M`).join(', ');

    const prompt = `
        You are an expert financial analyst for a small-to-medium-sized business.
        Analyze the following simplified monthly Profit and Loss data (in millions of currency units) and provide three key business insights.
        For each insight, provide one actionable recommendation.
        Keep the response concise and easy to understand for a business owner.
        Format the output with each insight as a bullet point.

        Profit & Loss Data: ${dataSummary}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.5,
                topP: 0.95,
                topK: 64,
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        // This makes sure a specific error message is shown to the user.
        if (error instanceof Error) {
            return `Error calling Gemini API: ${error.message}`;
        }
        return "An unknown error occurred while contacting the Gemini API.";
    }
};

export { getBusinessInsights };
