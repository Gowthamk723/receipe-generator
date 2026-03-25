import { useState } from "react";
import "./RecipeForm.css";

export default function RecipeForm({
  onRecipeGenerated,
  setLoading,
  loading,
}) {
  const [ingredients, setIngredients] = useState("");
  const [servings, setServings] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (ingredients.split(",").length < 2) {
      alert("Enter at least 2 ingredients");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:4000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients, servings }),
      });

      const data = await response.json();
      onRecipeGenerated(data);
    } catch (error) {
      alert("Failed to generate recipe. Is backend running?");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <input
        className="recipe-input"
        placeholder="Ingredients (comma separated)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        disabled={loading}
      />

      <input
        className="recipe-input"
        type="number"
        min="1"
        value={servings}
        onChange={(e) => setServings(e.target.value)}
        disabled={loading}
      />

      <button className="generate-btn" disabled={loading}>
        {loading ? "Generating..." : "Generate Recipe"}
      </button>

      {loading && <div className="spinner"></div>}
    </form>
  );
}
