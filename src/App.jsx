import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import './App.css'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import AllTheBooks from './components/AllTheBooks'
import CommentArea from './components/CommentArea'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAsin, setSelectedAsin] = useState(null)

  return (
    <div className="App">
      <MyNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Welcome />
      <Container className="my-4">
        <Row className="g-4">
          <Col md={8}>
            <AllTheBooks
              searchQuery={searchQuery}
              selectedAsin={selectedAsin}
              setSelectedAsin={setSelectedAsin}
            />
          </Col>
          <Col md={4}>
            <CommentArea selectedAsin={selectedAsin} />
          </Col>
        </Row>
      </Container>
      <MyFooter />
    </div>
  )
}

export default App
