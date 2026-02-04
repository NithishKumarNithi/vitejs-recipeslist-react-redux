const initialState =  []

export default function recipeReducer(state = initialState, action){
    switch (action.type){
        case 'recipe/loadRecipe': {
            return [...action.payload]
        }
        case 'recipe/increaseLikesCount' : {
            return state.map((recipe) => {
                    if (recipe.id == action.payload) {
                        let likeCount = recipe.likes + 1;
                        return { ...recipe, likes: likeCount };
                    }
                    return recipe;
                })
        }
        default: 
            return state;
    }
}