import { useState } from "react";
import RecipeForm from "./components/RecipeForm";
import RecipeDisplay from "./components/RecipeDisplay";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="app-container">
      <h1 className="app-title">🍳 AI Recipe Generator</h1>

      <RecipeForm
        onRecipeGenerated={setRecipe}
        setLoading={setLoading}
        loading={loading}
      />

      {loading && <div className="loading-text">Generating recipe...</div>}

      {recipe && !loading && <RecipeDisplay recipe={recipe} />}

      <Favorites />
    </div>
  );
}

export default App;
