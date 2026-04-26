import './index.css'

const CommentSection = props => {
  const {comments} = props

  return (
    <ul className="comments-list">
      {comments.map((eachComment, index) => (
        <li key={index} className="comment-item">
          <p className="comment-text">
            <span className="comment-user-name">{eachComment.username}</span>{' '}
            {eachComment.comment}
          </p>
        </li>
      ))}
    </ul>
  )
}

export default CommentSection
