import { ListGroup } from 'react-bootstrap'
import SingleComment from './SingleComment'

const CommentList = ({ commentsToShow = [] }) => {
  return (
    <ListGroup className="mt-2 shadow-sm">
      {commentsToShow.length === 0 ? (
        <ListGroup.Item>Nessuna recensione presente.</ListGroup.Item>
      ) : (
        commentsToShow.map((c) => (
          <SingleComment key={c._id} comment={c} />
        ))
      )}
    </ListGroup>
  )
}

export default CommentList
