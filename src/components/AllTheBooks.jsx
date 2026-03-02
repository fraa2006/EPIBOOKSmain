import { useState } from "react"
import { Container, Row, Col, Button, ButtonGroup } from "react-bootstrap"
import SingleBook from "./SingleBook"
import fantasy from "../data/fantasy.json"
import history from "../data/history.json"
import horror from "../data/horror.json"
import romance from "../data/romance.json"
import scifi from "../data/scifi.json"

const AllTheBooks = ({
  searchQuery = "",
  selectedAsin,
  setSelectedAsin,
}) => {
  const [currentBooks, setCurrentBooks] = useState(fantasy)
  const [selectedCategory, setSelectedCategory] = useState("fantasy")
  const normalizedSearchQuery = (searchQuery || "").toLowerCase()

  return (
    <Container className="my-4">
      <div className="text-center mb-5">
        <h4 className="mb-3">Scegli una categoria</h4>
        <ButtonGroup aria-label="Categories" className="mb-4">
          <Button
            variant={selectedCategory === "fantasy" ? "primary" : "outline-primary"}
            onClick={() => {
              setCurrentBooks(fantasy)
              setSelectedCategory("fantasy")
            }}
          >
            Fantasy
          </Button>

          <Button
            variant={selectedCategory === "history" ? "primary" : "outline-primary"}
            onClick={() => {
              setCurrentBooks(history)
              setSelectedCategory("history")
            }}
          >
            History
          </Button>

          <Button
            variant={selectedCategory === "horror" ? "primary" : "outline-primary"}
            onClick={() => {
              setCurrentBooks(horror)
              setSelectedCategory("horror")
            }}
          >
            Horror
          </Button>

          <Button
            variant={selectedCategory === "romance" ? "primary" : "outline-primary"}
            onClick={() => {
              setCurrentBooks(romance)
              setSelectedCategory("romance")
            }}
          >
            Romance
          </Button>

          <Button
            variant={selectedCategory === "scifi" ? "primary" : "outline-primary"}
            onClick={() => {
              setCurrentBooks(scifi)
              setSelectedCategory("scifi")
            }}
          >
            Sci-Fi
          </Button>
        </ButtonGroup>
      </div>

      <Row className="g-4">
        {currentBooks
          .filter((book) =>
            book.title.toLowerCase().includes(normalizedSearchQuery)
          )
          .map((book) => (
            <Col xs={12} sm={6} md={6} lg={4} xl={3} key={book.asin}>
              <SingleBook
                book={book}
                selectedAsin={selectedAsin}
                setSelectedAsin={setSelectedAsin}
              />
            </Col>
          ))}
      </Row>
    </Container>
  )
}

export default AllTheBooks
