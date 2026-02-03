import {Button, Card } from 'react-bootstrap';
import {BiDrink} from 'react-icons/bi'
import {MdOutlineNoDrinks} from 'react-icons/md'

function Item({c, canvas}) {
  const { id, name, subc, desc, img } = c
  return (
    <Card >
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{name} 
        ({subc === 'Alcoholic' ? <BiDrink /> : <MdOutlineNoDrinks />})
        </Card.Title>
        <Card.Text className='ellipsis'>{desc}</Card.Text>
        <Button onClick={ () => canvas(true, id) } variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;