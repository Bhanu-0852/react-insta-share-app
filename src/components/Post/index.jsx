import {useState} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import PostActions from '../PostActions'
import CommentSection from '../CommentSection'
import './index.css'

const Post = props => {
  const {postDetails} = props
  const {
    postId,
    userId,
    userName,
    profilePic,
    postDetails: {imageUrl, caption},
    likesCount: initialLikesCount,
    comments,
    createdAt,
  } = postDetails

  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(initialLikesCount)

  const toggleLikeStatus = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/insta-share/posts/${postId}/like`
    const likeStatus = !isLiked

    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({like_status: likeStatus}),
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      setIsLiked(likeStatus)
      setLikesCount(prevCount => (likeStatus ? prevCount + 1 : prevCount - 1))
    }
  }

  return (
    <div className="post-card-container">
      {/* Post Header with clickable username */}
      <div className="post-header">
        <div className="profile-pic-border">
          <img
            src={profilePic}
            alt="post author profile"
            className="post-profile-pic"
          />
        </div>
        <Link to={`/users/${userId}`} className="user-name-link">
          <p className="post-user-name">{userName}</p>
        </Link>
      </div>

      {/* Main Image */}
      <img src={imageUrl} alt="post" className="post-main-image" />

      {/* Post Footer (Actions, Likes, Caption, Comments) */}
      <div className="post-footer">
        <PostActions isLiked={isLiked} toggleLike={toggleLikeStatus} />
        <p className="likes-count">{likesCount} likes</p>
        <p className="post-caption">{caption}</p>
        <CommentSection comments={comments} />
        <p className="created-at">{createdAt}</p>
      </div>
    </div>
  )
}

export default Post
