import React from "react";
import { useState } from 'react'

export const IngredientList = (props) => {
    const {ingredientsList, ingredients, showRecipe} = props;
    const [recipeButtonText, setRecipeButtonText] = useState(true);
   
  return (
    <>
      <section>
        <h2>Ingredients in Hand:</h2>
        <p>
          You must have more than four ingredient at hand to generate recipe
        </p>
        <ol>{ingredientsList }</ol>
        {ingredients.length > 3 ? (
          <div className="get-recipe-container">
            <div>
              <h2>Ready for a recipe?</h2>
              <p>Geneate a recipe from your list of ingredients</p>
            </div>
            <div>
              <button onClick={()=>showRecipe(setRecipeButtonText(!recipeButtonText))}>
                {recipeButtonText ? "Get Recipe" : "Hide Recipe"}
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
};
