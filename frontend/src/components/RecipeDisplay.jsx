import "./RecipeDisplay.css";


export default function RecipeDisplay({ recipe }) {
  const saveFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    favs.push(recipe);
    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Added to favorites!");
  };

  return (
    <div>
      <h2>{recipe.recipeName}</h2>
      <p>Servings: {recipe.servings}</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>
            {ing.name} - {ing.quantity}
          </li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <ol>
        {recipe.instructions.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      <button onClick={saveFavorite}>⭐ Add to Favorites</button>
    </div>
  );
}
