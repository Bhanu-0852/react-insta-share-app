import {BsHeart} from 'react-icons/bs'
import {FcLike} from 'react-icons/fc'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'

import './index.css'

const PostActions = props => {
  const {isLiked, toggleLike} = props

  return (
    <div className="post-actions-container">
      {isLiked ? (
        <button
          type="button"
          className="action-button"
          data-testid="unLikeIcon"
          onClick={toggleLike}
        >
          <FcLike className="action-icon" />
        </button>
      ) : (
        <button
          type="button"
          className="action-button"
          data-testid="likeIcon"
          onClick={toggleLike}
        >
          <BsHeart className="action-icon" />
        </button>
      )}
      <button type="button" className="action-button">
        <FaRegComment className="action-icon" />
      </button>

      <button type="button" className="action-button">
        <BiShareAlt className="action-icon" />
      </button>
    </div>
  )
}

export default PostActions
