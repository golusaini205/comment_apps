import {useState} from 'react'
import {v4} from 'uuid'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

const Comments = () => {
  const [nameInput, setNameInput] = useState('')
  const [commentInput, setCommentInput] = useState('')
  const [commentsList, setCommentsList] = useState([])

  const onAddComment = event => {
    event.preventDefault()
    const randomIndex = Math.floor(
      Math.random() * initialContainerBackgroundClassNames.length,
    )
    const initialBackgroundColorClassName = `initial-container ${initialContainerBackgroundClassNames[randomIndex]}`

    const newComment = {
      id: v4(),
      name: nameInput,
      comment: commentInput,
      date: new Date(),
      isLiked: false,
      initialClassName: initialBackgroundColorClassName,
    }

    setCommentsList(prev => [...prev, newComment])
    setNameInput('')
    setCommentInput('')
  }

  const deleteComment = id => {
    setCommentsList(prev => prev.filter(each => each.id !== id))
  }

  const toggleLike = id => {
    setCommentsList(prev =>
      prev.map(each =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each,
      ),
    )
  }

  return (
    <div className="app-container">
      <div className="comments-container">
        <h1 className="app-heading">Comments</h1>
        <div className="comments-inputs">
          <form className="form" onSubmit={onAddComment}>
            <p className="form-description">
              Say something about 4.0 Technologies
            </p>
            <input
              type="text"
              className="name-input"
              placeholder="Your Name"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
            />
            <textarea
              placeholder="Your Comment"
              className="comment-input"
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              rows="6"
            />
            <button type="submit" className="add-button" alt="delete">
              Add Comment
            </button>
          </form>
          <img
            className="image"
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
          />
        </div>
        <hr className="line" />
        <p className="heading">
          <span className="comments-count">{commentsList.length}</span>
          Comments
        </p>
        <ul className="comments-list">
          {commentsList.map(comment => (
            <CommentItem
              key={comment.id}
              commentDetails={comment}
              deleteComment={deleteComment}
              toggleLike={toggleLike}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Comments
