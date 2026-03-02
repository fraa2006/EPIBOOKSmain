import { useState, useEffect } from "react"
import { Form, Button } from "react-bootstrap"

const AddComment = ({ elementId, onCommentAdded = () => {} }) => {
  const [comment, setComment] = useState({
    comment: "",
    rate: 1,
    elementId,
  })

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc4ZDlhOWY1Y2I1ZDAwMTU0ZjQzNDciLCJpYXQiOjE3NzI0NzI3NDYsImV4cCI6MTc3MzY4MjM0Nn0.-J0amqVnutNiDujPCcsd2XBQv39JnMB5c8LmXY25OmU"

  useEffect(() => {
    setComment((prev) => ({
      ...prev,
      elementId,
    }))
  }, [elementId])

  const sendComment = async (e) => {
    e.preventDefault()

    if (!elementId) {
      alert("Seleziona prima un libro!")
      return
    }

    try {
      const response = await fetch(
        "https://striveschool-api.herokuapp.com/api/comments/",
        {
          method: "POST",
          body: JSON.stringify(comment),
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        alert("Recensione inviata con successo!")

        setComment({
          comment: "",
          rate: 1,
          elementId,
        })

        onCommentAdded()
      } else {
        throw new Error("Errore durante l'invio")
      }
    } catch (error) {
      console.error(error)
      alert("Non e stato possibile inviare la recensione.")
    }
  }

  return (
    <Form onSubmit={sendComment} className="mt-3 p-2 border rounded bg-light">
      <Form.Group className="mb-2">
        <Form.Label className="small fw-bold">Lascia una recensione</Form.Label>
        <Form.Control
          type="text"
          placeholder="Cosa ne pensi?"
          value={comment.comment}
          onChange={(e) => setComment({ ...comment, comment: e.target.value })}
          required
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label className="small fw-bold">Valutazione</Form.Label>
        <Form.Select
          value={comment.rate}
          onChange={(e) => setComment({ ...comment, rate: Number(e.target.value) })}
        >
          <option value="1">1 Stella</option>
          <option value="2">2 Stelle</option>
          <option value="3">3 Stelle</option>
          <option value="4">4 Stelle</option>
          <option value="5">5 Stelle</option>
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="success" size="sm" className="w-100">
        Invia
      </Button>
    </Form>
  )
}

export default AddComment
