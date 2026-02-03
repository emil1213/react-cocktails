import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';
import { Card, Offcanvas } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import CocktailService from '../service/cocktail';
import Details from './Details';

function App() {
  const [show, setShow] = useState(false);
  const [cocktails, setCocktails] = useState([])
  const [id, setId] = useState(11007);
  const canvas = (st, id = 0) => {
    setId(id);
    setShow(st);
  }

  useEffect( () => {
    const cocktail = new CocktailService({})
    cocktail.byId(id).then( c => {
      setCocktails(c)
    } )
  }, [id])

  
  return (
    <div>
      <Header />
      <Main canvas={canvas} />
      <Footer />

      <Details show={show} canvas={canvas} cocktails={cocktails} />
    </div>
  );
}

export default App;
