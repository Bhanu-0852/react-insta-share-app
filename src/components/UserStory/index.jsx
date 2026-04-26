import './index.css'

const UserStory = props => {
  const {storyDetails} = props
  const {userName, storyUrl} = storyDetails

  return (
    <div className="story-item-container">
      <img src={storyUrl} alt="user story" className="story-image" />
      <p className="story-user-name">{userName}</p>
    </div>
  )
}

export default UserStory
