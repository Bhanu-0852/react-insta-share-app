import {BsGrid3X3} from 'react-icons/bs'
import './index.css'

const Profile = props => {
  const {profileData, altPrefix} = props
  const {
    userId,
    userName,
    profilePic,
    followersCount,
    followingCount,
    userBio,
    postsCount,
    posts,
    stories,
  } = profileData

  return (
    <div className="profile-content-container">
      {/* --- Profile Header Section --- */}
      <div className="profile-header-section">
        {/* Mobile-only username placed at the very top */}
        <h1 className="profile-user-name-top mobile-only">{userName}</h1>

        <div className="profile-pic-and-stats-container">
          <img
            src={profilePic}
            alt={`${altPrefix} profile`}
            className="profile-main-image"
          />
          <div className="profile-stats-container">
            <h1 className="profile-user-name desktop-only">{userName}</h1>
            <div className="profile-stats-row">
              <p className="stat-text">
                <span className="stat-number">{postsCount}</span>
                <br className="mobile-break" /> posts
              </p>
              <p className="stat-text">
                <span className="stat-number">{followersCount}</span>
                <br className="mobile-break" /> followers
              </p>
              <p className="stat-text">
                <span className="stat-number">{followingCount}</span>
                <br className="mobile-break" /> following
              </p>
            </div>
            <p className="profile-user-id desktop-only">{userId}</p>
            <p className="profile-bio desktop-only">{userBio}</p>
          </div>
        </div>

        <div className="profile-bio-container mobile-only">
          <p className="profile-user-id">{userId}</p>
          <p className="profile-bio">{userBio}</p>
        </div>
      </div>

      {/* --- Stories Section --- */}
      {stories.length > 0 && (
        <ul className="profile-stories-list">
          {stories.map(eachStory => (
            <li key={eachStory.id} className="profile-story-item">
              <img
                src={eachStory.image}
                alt={`${altPrefix} story`}
                className="profile-story-image"
              />
            </li>
          ))}
        </ul>
      )}

      <hr className="profile-divider" />

      {/* --- Posts Section --- */}
      <div className="profile-posts-header">
        <BsGrid3X3 className="grid-icon" />
        <h1 className="posts-heading">Posts</h1>
      </div>

      {posts.length > 0 ? (
        <ul className="profile-posts-grid">
          {posts.map(eachPost => (
            <li key={eachPost.id} className="profile-post-item">
              <img
                src={eachPost.image}
                alt={`${altPrefix} post`}
                className="profile-post-image"
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="no-posts-container">
          <img
            src="https://res.cloudinary.com/dakquidzb/image/upload/v1776844566/Group_7355no_posts_hqgqsw.png"
            alt="no posts"
            className="no-posts-image"
          />
          <h1 className="no-posts-heading">No Posts Yet</h1>
        </div>
      )}
    </div>
  )
}

export default Profile
