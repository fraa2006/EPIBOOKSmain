import { ListGroup } from 'react-bootstrap'

const SingleComment = ({ comment }) => {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <span>{comment.comment}</span>
      <span className="badge bg-primary rounded-pill">Voto: {comment.rate}</span>
    </ListGroup.Item>
  )
}

export default SingleComment