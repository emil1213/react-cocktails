import { useEffect, useState } from "react"
import { Card, Row } from "react-bootstrap"
import CocktailService from "../service/cocktail"

function Random() {
    const [rndCockt, setRndCockt] = useState({})
    
    useEffect(() => { 
        const cocktail = new CocktailService()
        cocktail.random().then(c => {
            setRndCockt(c)
            }
        )
    }, [])
    

    const {name, cath, subc, glass, desc, img, ingr=[] } = rndCockt 
    return (
        <div>
            <Card>
                <Row xs={1} md={2}>
                    <div>
                        <Card.Img variant="top" src={img} />
                    </div>
                    <div>
                        <Card.Body>
                            <Card.Title>{name} <br/><small>({cath} - {subc})</small></Card.Title>
                            <Card.Text><b>Glass:</b> {glass}</Card.Text>
                            <p><b>Ingredients:</b></p>
                            <ol>
                                {
                                    ingr.map( (ingredient, i) => <li key={i}>{ingredient}</li> )
                                }
                            </ol>                            
                            <Card.Text>{desc}</Card.Text>
                        </Card.Body>
                    </div>
                </Row>
            </Card>
        </div>
    )
}

export default Random