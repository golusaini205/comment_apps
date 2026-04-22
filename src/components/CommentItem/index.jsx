import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, deleteComment, toggleLike} = props
  const {id, name, comment, initialClassName, date, isLiked} = commentDetails
  const initial = name ? name[0].toUpperCase() : ''

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const postedTime = formatDistanceToNow(date)

  return (
    <li className="comment-item">
      <div className="comment-container">
        <div className={initialClassName}>
          <p className="initial">{initial}</p>
        </div>
        <div>
          <div className="username-time-container">
            <p className="username">{name}</p>
            <p className="time">{postedTime} ago</p>
          </div>
          <p className="comment">{comment}</p>
        </div>
      </div>
      <div className="buttons-container">
        <div className="like-container">
          <button type="button" onClick={() => toggleLike(id)}>
            <img className="like" src={likeImgUrl} alt="like" />
            <span>Like</span>
          </button>
        </div>
        {/* ✅ Delete button with testid */}
        <button
          className="button"
          type="button"
          data-testid="delete"
          onClick={() => deleteComment(id)}
        >
          <img
            className="delete"
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
          />
        </button>
      </div>
      <hr className="comment-line" />
    </li>
  )
}

export default CommentItem
