class CocktailService {
    constructor() {
        this.path = "https://www.thecocktaildb.com/api/json/v1/1"
    }

    dataLoad(file) {
        return fetch(file)
            .then(res => res.json())
            .then(json => json.drinks);
    }

    random() {
        return this.dataLoad(`${this.path}/random.php`)
            .then(arr => this.transform(arr[0]) )
    }

    byId(id) {
        if( !id ) return new Promise( () => {})
        return this.dataLoad(`${this.path}/lookup.php?i=${id}`)
            .then(arr => this.transform(arr[0]) )
    }

    byFirstLetter(letter) {
        return this.dataLoad(`${this.path}/search.php?f=${letter}`)
            .then(arr => arr ? arr.map( obj => this.transform(obj) ) : null)
    }

    transform(obj) {
        return {
            id: obj.idDrink,
            name: obj.strDrink,
            cath: obj.strCategory,
            subc: obj.strAlcoholic,
            glass: obj.strGlass,
            desc: obj.strInstructions,
            img: obj.strDrinkThumb,
            ingr: Object.entries(obj)
                    .filter( arr => arr[0].includes("strIngredient") && arr[1] !== null)
                    .map(arr => arr[1])
        }
    }
    
}

export default CocktailService
