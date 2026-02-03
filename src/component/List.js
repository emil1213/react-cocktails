import { Button, Col, Row } from "react-bootstrap"
import Item from "./Item"
import CocktailService from "../service/cocktail"
import { useEffect, useState } from "react"

function List({canvas}) {
  const [cocktails, setCocktails] = useState([])
  const [letter, setLetter] = useState('a')

  useEffect( () => {
    const cocktail = new CocktailService({})
    cocktail.byFirstLetter(letter).then( arr => setCocktails(arr ? arr : []) )
  }, [letter])
    
  const abc = 'abcdefghijklmnopqrstuvwxyz'.split('');
  return (
    <div>
      <div className="d-flex justify-content-center flex-wrap my-3" >
      {
        abc.map((l, i) => 
          (
            <Button variant="outline-danger" size="sm" className="m-1" style={{ width: '2rem'}} key={i}
              onClick={ () => setLetter(l) }>
              { l.toUpperCase() }
            </Button>
          )
        )
      }
      </div>

      <Row xs={1} md={2} lg={4}>
        {
          cocktails.length ?  cocktails.map( (c, i) => <Col key={i} className="py-2"><Item c={c} canvas={canvas} /></Col> ) : 
          <div className="my-5 py-5">
            <h6>No cocktails starts with "{letter.toLocaleUpperCase()}"</h6>
          </div>

        }
      </Row>
    </div>
  )
}

export default List