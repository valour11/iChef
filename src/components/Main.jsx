import React from "react";
import { useState } from "react";
import { RecipeData } from "./RecipeData";
import { IngredientList } from "./IngredientList";
import { getRecipeFromGemini } from "../ai";
import spinner from '../assets/Spinner.gif'

export const Main = () => {
    // states
  const [ingredients, setIngredients] = useState([]);
    const [recipeShown, setRecipeShown] = useState('');
    const [showSpinner, setShowSpinner] = useState(false)
    let message;

  // mapping through the ingredients array
  const ingredientItems = ingredients.map((item) => <li key={item}>{item}</li>);

//   geting form data function
  const handleAddIngredient = (formData) => {
    const ingredientInput = formData.get("recipe-input");
    if(ingredientInput === '')return null
    setIngredients((prevIngredients) => [...prevIngredients, ingredientInput]);
  };

// showing generated recipe function
  async function showRecipe(){
    const generatedRecipe = await getRecipeFromGemini(ingredients);
    setRecipeShown(generatedRecipe)
    setShowSpinner(true)
  }

  return (
    <main>
      <h2>Enter your Ingredients below, hit generate and leave the rest for the Chef.</h2>
      <form action={handleAddIngredient} className="ingredient-form">
        <label htmlFor="recipe-input">Enter ingredients:</label>
        <input
          type="text"
          id="recipe-input"
          name="recipe-input"
          placeholder="e.g. chicken, rice, broccoli"
        />
        <button type="submit"> Add Ingredient</button>
      </form>

      {ingredients.length > 0 ? (
        <IngredientList 
          ingredientsList = {ingredientItems}
          ingredients = {ingredients}
          showRecipe = {showRecipe}
        />
      ) : null}

      {/* recipes */}
      <div>
        {/* {showSpinner ? <img src={spinner}/>: ''} */}
      </div>
      <section>
        { recipeShown ? <RecipeData recipe= {recipeShown}/>: ''
        }</section>
      
    </main>
  );
};
