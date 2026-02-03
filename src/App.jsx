import { useState, useEffect, Suspense, lazy } from 'react';
import { Card, CardBody, CardHeader } from './components/UI/Card';
// import RecipeList from './components/RecipeList';
import './App.css';

const LazyRecipeComponent = lazy(() => import('./components/RecipeList'));

function App() {
  const [recipes, setRecipes] = useState([]);

  async function getRecipes() {
    const fetchRecipe = await fetch('https://dummyjson.com/recipes?limit=10');

    if (!fetchRecipe.ok) {
      throw Error('Error fetching recipes');
    }

    const result = await fetchRecipe.json();

    if (result.length === 0) {
      throw Error('Data not found');
    }

    // add likes property to recipes
    const updateRecipes = result.recipes.map((recipe) => {
      recipe.likes = 0;
      recipe.favourite = recipe.id > 5 ? true : false;
      return recipe;
    });

    setRecipes(updateRecipes);
  }

  useEffect(() => {
    getRecipes();
  }, []);

  function updateLikes(id) {
    setRecipes((recipes) =>
      recipes.map((recipe) => {
        if (recipe.id == id) {
          let likeCount = recipe.likes + 1;
          return { ...recipe, likes: likeCount };
        }
        return recipe;
      })
    );
  }

  return (
    <>
      <h1>React + Redux</h1>

      <h2>Simple Store Using Dummy Json API</h2>

      {/* recipe lists */}
      <Card>
        <CardHeader>
          <h1> Famous Recipes </h1>
        </CardHeader>
        <CardBody>
        <Suspense fallback={<div style={{color: "red"}}> @Loading Recipes...</div>}>
          {/* <RecipeList recipes={recipes} updatelikes={updateLikes} /> */}
          <LazyRecipeComponent recipes={recipes} updatelikes={updateLikes} />
        </Suspense>
        </CardBody>
      </Card>
    </>
  );
}

export default App;
