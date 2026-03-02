import { Component } from "react"
import { Spinner, Alert } from "react-bootstrap"
import CommentList from "./CommentList"
import AddComment from "./AddComment"

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false,
    isError: false,
  }

  token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc4ZDlhOWY1Y2I1ZDAwMTU0ZjQzNDciLCJpYXQiOjE3NzI0NzI3NDYsImV4cCI6MTc3MzY4MjM0Nn0.-J0amqVnutNiDujPCcsd2XBQv39JnMB5c8LmXY25OmU"

  fetchComments = async (asin) => {
    if (!asin) {
      this.setState({ comments: [], isLoading: false, isError: false })
      return
    }

    this.setState({ isLoading: true, isError: false })

    try {
      const response = await fetch(
        "https://striveschool-api.herokuapp.com/api/comments/" + asin,
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        }
      )

      if (response.ok) {
        const data = await response.json()
        this.setState({ comments: data, isLoading: false })
      } else {
        this.setState({ isError: true, isLoading: false })
      }
    } catch (error) {
      console.error(error)
      this.setState({ isError: true, isLoading: false })
    }
  }

  componentDidMount() {
    if (this.props.selectedAsin) {
      this.fetchComments(this.props.selectedAsin)
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.selectedAsin !== this.props.selectedAsin) {
      this.fetchComments(this.props.selectedAsin)
    }
  }

  render() {
    const { selectedAsin } = this.props
    if (!selectedAsin) {
      return (
        <div className="mt-3">
          <hr />
          <h6>Recensioni</h6>
          <p className="small text-muted">
            Seleziona un libro a sinistra per vedere le recensioni.
          </p>
        </div>
      )
    }

    return (
      <div className="mt-3 text-dark">
        <hr />
        <h6>Recensioni</h6>

        {this.state.isLoading && (
          <Spinner animation="border" size="sm" className="d-block mx-auto" />
        )}

        {this.state.isError && (
          <Alert variant="danger" className="py-2 small">
            Impossibile caricare i commenti (Errore 401)
          </Alert>
        )}

        <CommentList commentsToShow={this.state.comments} />
        <AddComment
          elementId={selectedAsin}
          onCommentAdded={() => this.fetchComments(selectedAsin)}
        />
      </div>
    )
  }
}

export default CommentArea
