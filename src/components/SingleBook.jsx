import { Card } from "react-bootstrap"

const SingleBook = ({ book, selectedAsin, setSelectedAsin }) => {
  const isSelected = selectedAsin === book.asin

  return (
    <Card
      className="h-100 shadow-sm"
      style={{
        border: isSelected ? "3px solid red" : "1px solid #dee2e6",
        transition: "transform 0.2s ease-in-out, border 0.2s ease-in-out",
        cursor: "pointer",
      }}
      onClick={() => setSelectedAsin(book.asin)}
    >
      <Card.Img
        variant="top"
        src={book.img}
        style={{ height: "420px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold" style={{ fontSize: "1rem", minHeight: "3rem" }}>
          {book.title}
        </Card.Title>
        <Card.Text className="text-success fw-bold fs-5 mb-0">EUR {book.price}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default SingleBook
