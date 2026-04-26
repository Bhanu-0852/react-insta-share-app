import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'

import Header from '../Header'
import Profile from '../Profile'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'

import './index.css'

const UserDetails = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [userDetailsData, setUserDetailsData] = useState({})

  const {id} = useParams()

  const getUserProfile = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/insta-share/users/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedData = {
        id: data.user_details.id,
        userId: data.user_details.user_id,
        userName: data.user_details.user_name,
        profilePic: data.user_details.profile_pic,
        followersCount: data.user_details.followers_count,
        followingCount: data.user_details.following_count,
        userBio: data.user_details.user_bio,
        postsCount: data.user_details.posts_count,
        posts: data.user_details.posts.map(eachPost => ({
          id: eachPost.id,
          image: eachPost.image,
        })),
        stories: data.user_details.stories.map(eachStory => ({
          id: eachStory.id,
          image: eachStory.image,
        })),
      }
      setUserDetailsData(formattedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getUserProfile()
  }, [id])

  const renderLoadingView = () => (
    <div className="user-loader-container" data-testid="loader">
      <TailSpin color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailureView = () => <FailureView onRetry={getUserProfile} />

  const renderSuccessView = () => (
    <Profile profileData={userDetailsData} altPrefix="user" />
  )

  const renderProfile = () => {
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

  return (
    <>
      <Header />
      <div className="user-page-container">{renderProfile()}</div>
    </>
  )
}

export default UserDetails
