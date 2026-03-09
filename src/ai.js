import { GoogleGenerativeAI } from "@google/generative-ai";
import Loading from "./components/Loading";

// const genAi = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const genAi = new GoogleGenerativeAI("AIzaSyDypW6sQ02PUME_94tc8L4feKgp9qUnj_I");
const model = genAi.getGenerativeModel({ model: "gemini-2.5-flash" });

const loading = "Preparing Recipe"


export async function getRecipeFromGemini(ingredientsArray){
    const ingredientsString = ingredientsArray.join(",");

    const prompt = ` i have ${ingredientsString}. You are an assistant that receives a list of ingredients(those listed above) that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page`
    
    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.log(`something went wrong: ${error}`);
    };

    if (!result.response,text()) {
        return loading;
    }
};


