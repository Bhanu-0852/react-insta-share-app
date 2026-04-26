import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'

import Post from '../Post'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'

import './index.css'

const PostsList = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [postsData, setPostsData] = useState([])

  const getPosts = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/insta-share/posts'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      // Formatting the snake_case API response to camelCase for our React components
      const formattedData = data.posts.map(eachPost => ({
        postId: eachPost.post_id,
        userId: eachPost.user_id,
        userName: eachPost.user_name,
        profilePic: eachPost.profile_pic,
        postDetails: {
          imageUrl: eachPost.post_details.image_url,
          caption: eachPost.post_details.caption,
        },
        likesCount: eachPost.likes_count,
        comments: eachPost.comments.map(eachComment => ({
          userName: eachComment.user_name,
          userId: eachComment.user_id,
          comment: eachComment.comment,
        })),
        createdAt: eachPost.created_at,
      }))
      setPostsData(formattedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getPosts()
  }, [])

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailureView = () => <FailureView onRetry={getPosts} />

  const renderSuccessView = () => (
    <ul className="posts-list-container">
      {postsData.map(eachPost => (
        <li key={eachPost.postId} className="post-list-item">
          <Post postDetails={eachPost} />
        </li>
      ))}
    </ul>
  )

  const renderPosts = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return <div className="feed-container">{renderPosts()}</div>
}

export default PostsList
