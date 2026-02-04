import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Card, CardBody, CardHeader } from './components/UI/Card';
// import RecipeList from './components/RecipeList';
import './App.css';
import { useSelector, useDispatch } from 'react-redux';
// import store from './store';

const LazyRecipeComponent = lazy(() => import('./components/RecipeList'));

const recipeSelector = state => state.recipes;

function App() {
  // const [recipes, setRecipes] = useState([]);
  const recipes = useSelector(recipeSelector);
  const dispatch = useDispatch()

  async function getRecipes() {
    const fetchRecipe = await fetch('https://dummyjson.com/recipes?limit=10');

    if (!fetchRecipe.ok) {
      throw Error('Error fetching recipes');
    }

    const result = await fetchRecipe.json();

    // add likes property to recipes
    const updateRecipes = result.recipes.map((recipe) => {
      recipe.likes = 0;
      recipe.favourite = recipe.id > 5 ? true : false;
      return recipe;
    });
    dispatch({ type: 'recipe/loadRecipe', payload: updateRecipes })
    
    // setRecipes(updateRecipes);
  }
  const effectRan = useRef(false);
  useEffect(() => {
    if (!effectRan.current) {
      getRecipes();
      effectRan.current = true;
    }    
  }, []);

  function updateLikes(id) {
    // setRecipes((recipes) =>
    //   recipes.map((recipe) => {
    //     if (recipe.id == id) {
    //       let likeCount = recipe.likes + 1;
    //       return { ...recipe, likes: likeCount };
    //     }
    //     return recipe;
    //   })
    // );
    console.log("like")
    dispatch({type: 'recipe/increaseLikesCount', payload: id})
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

/*

states require in my app

* Recipes
* Recipes Likes

*/
