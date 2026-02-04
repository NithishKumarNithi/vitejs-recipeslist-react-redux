export default function RecipeList({ recipes, updatelikes }) {
  function handleLikes(id, e) {
    e.preventDefault();
    updatelikes(id);
  }

  // if (recipes.length === 0) {
  //   return ( <h1>Data not found</h1>);
  // }

  return (
    <ul className="recipes">
      {recipes.map((recipe) => {
        return (
          <li key={recipe.id}>
            <div className="recipeImg">
              <img src={recipe.image} alt={recipe.name} />
            </div>
            <ol className="recipeDetails">
              <li>
                <b>Name </b> : {recipe.name}
              </li>
              <li>
                <b>Cuisine</b> : {recipe.cuisine}
              </li>
              <li>
                <b>PrepTime</b> : {recipe.prepTimeMinutes} minutes
              </li>
              <li>
                <b>CookingTime </b> : {recipe.cookTimeMinutes} minutes
              </li>
              <li>
                <b>Rating</b> : {recipe.rating}
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handleLikes(recipe.id, e)}
                >
                  Likes : {recipe.likes}
                </button>
              </li>
              <li>
                <b>Favourite </b> : {recipe.favourite ? "Yes" : "No"}
              </li>
            </ol>
          </li>
        );
      })}
    </ul>
  );
}
