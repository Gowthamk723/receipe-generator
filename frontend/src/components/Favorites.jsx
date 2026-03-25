import "./Favorites.css";

export default function Favorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

  if (favorites.length === 0) return <p>No favorites yet</p>;

  return (
    <div>
      <h2>⭐ Favorites</h2>
      {favorites.map((recipe, index) => (
        <div key={index}>
          <h4>{recipe.recipeName}</h4>
        </div>
      ))}
    </div>
  );
}
