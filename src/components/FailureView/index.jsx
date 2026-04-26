import './index.css'

const FailureView = props => {
  const {onRetry} = props

  const onClickRetry = () => {
    onRetry()
  }

  return (
    <div className="failure-view-container">
      <img
        src="https://res.cloudinary.com/dakquidzb/image/upload/v1776844564/alert-trianglehome_failure_smxyry.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">
        Something went wrong. Please try again
      </h1>
      <button type="button" className="retry-button" onClick={onClickRetry}>
        Try again
      </button>
    </div>
  )
}

export default FailureView
