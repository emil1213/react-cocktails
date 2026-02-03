import React from 'react'
import { Button, Card, Offcanvas } from 'react-bootstrap'

function Details({show, canvas, cocktails, addToOrder, setModalShow}) {
    const {id,name, cath, subc, glass, desc, img, ingr=[] } = cocktails

    return (
        <Offcanvas show={show} onHide={ () => canvas(false) }>
            <Offcanvas.Header closeButton>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
            <Card.Body>
                <Card.Title>{name} <br/><small>({cath} - {subc})</small></Card.Title>
                <Card.Img variant="top" src={img} />
                <Card.Text><b>Glass:</b> {glass}</Card.Text>
                <p><b>Ingredients:</b></p>
                <ol>
                    {
                        ingr.map( (ingredient, i) => <li key={i}>{ingredient}</li> )
                    }
                </ol>                            
                <Card.Text>{desc}</Card.Text>
                <Button variant="primary" onClick={ () => { addToOrder(id); setModalShow(true) } }>Ye məni</Button>
            </Card.Body>
            </Offcanvas.Body>
        </Offcanvas>
    )
}

export default Details