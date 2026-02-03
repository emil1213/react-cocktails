import { Container } from "react-bootstrap"
import List from "./List"
import Random from "./Random"

function Main({canvas}) {
  return (
    <main className="p-5">
        <Container>
            <Random />
            <List canvas={canvas} />
        </Container>
    </main>
  )
}

export default Main