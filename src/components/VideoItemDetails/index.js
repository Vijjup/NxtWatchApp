import {Component} from 'react'
import {formatDistanceToNow} from 'date-fns'
import ReactPlayer from 'react-player'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import Header from '../Header'
import Sidebar from '../Sidebar'

import {
  VideoItemDetailsContainer,
  VideoItemDetailsSidebarBodyContainer,
  VideoItemDetailsBodyContainer,
  VideoItemDetailsTitle,
  VideoItemDetailsViewsDateLikeDislikeSaveContainer,
  VideoItemDetailsViewsDateContainer,
  VideoItemDetailsViews,
  Dot,
  VideoItemDetailsDate,
  VideoItemDetailsLikeDislikeSaveContainer,
  LikeButton,
  LikeIcon,
  LikeText,
  DisLikeButton,
  DisLikeIcon,
  DisLikeText,
  SaveButton,
  SaveIcon,
  SaveText,
  HorizontalLine,
  ChannelNameProfileSubscribersContainer,
  ProfileImage,
  ChannelNameSubscribersContainer,
  ChannelName,
  Subscribers,
  Description,
  VideoItemDetailsFailureViewContainer,
  VideoItemDetailsFailureImg,
  VideoItemDetailsFailureTitle,
  VideoItemDetailsFailureDescription,
  VideoItemDetailsFailureRetryButton,
  VideoItemDetailsLoaderContainer,
} from './styledComponent'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class VideoItemDetails extends Component {
  state = {
    apiState: apiConstants.initial,
    videoItemDetails: {},
    isLikeActive: false,
    isDisLikeActive: false,
  }

  componentDidMount() {
    this.getVideoItemDetails()
  }

  onClickLike = () => {
    this.setState(prevState => ({
      isLikeActive: !prevState.isLikeActive,
      isDisLikeActive: false,
    }))
  }

  onClickDisLike = () => {
    this.setState(prevState => ({
      isDisLikeActive: !prevState.isDisLikeActive,
      isLikeActive: false,
    }))
  }

  getVideoItemDetails = async () => {
    this.setState({apiState: apiConstants.loading})

    const {match} = this.props
    const {video_id: videoId} = match.params

    const videoItemDetailsApiUrl = `https://apis.ccbp.in/videos/${videoId}`
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(videoItemDetailsApiUrl, options)

    if (response.ok) {
      const data = await response.json()

      const formattedVideoItemDetails = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        name: data.video_details.channel.name,
        profileImageUrl: data.video_details.channel.profile_image_url,
        subscriberCount: data.video_details.channel.subscriber_count,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }

      this.setState({
        apiState: apiConstants.success,
        videoItemDetails: formattedVideoItemDetails,
      })
    } else {
      this.setState({apiState: apiConstants.failure})
    }
  }

  renderVideoItemDetailsSuccessView = () => {
    const {videoItemDetails, isLikeActive, isDisLikeActive} = this.state

    const {
      title,
      videoUrl,
      name,
      profileImageUrl,
      subscriberCount,
      viewCount,
      publishedAt,
      description,
    } = videoItemDetails

    const formattedDate = formatDistanceToNow(new Date(publishedAt)).split(' ')
    const publishedTime = formattedDate[1]
    const publishedDuration = formattedDate[2]

    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme, savedVideos, addOrRemoveSavedVideo} = value

          const isVideoSaved = savedVideos.some(
            eachVideo => eachVideo.id === videoItemDetails.id,
          )

          const onClickSave = () => {
            addOrRemoveSavedVideo(videoItemDetails)
          }

          return (
            <VideoItemDetailsBodyContainer isDarkTheme={isDarkTheme}>
              <ReactPlayer url={videoUrl} controls width="100%" height="60vh" />
              <VideoItemDetailsTitle isDarkTheme={isDarkTheme}>
                {title}
              </VideoItemDetailsTitle>

              <VideoItemDetailsViewsDateLikeDislikeSaveContainer>
                <VideoItemDetailsViewsDateContainer>
                  <VideoItemDetailsViews isDarkTheme={isDarkTheme}>
                    {viewCount} views
                  </VideoItemDetailsViews>
                  <Dot>•</Dot>
                  <VideoItemDetailsDate isDarkTheme={isDarkTheme}>
                    {publishedTime} {publishedDuration} ago
                  </VideoItemDetailsDate>
                </VideoItemDetailsViewsDateContainer>

                <VideoItemDetailsLikeDislikeSaveContainer>
                  <LikeButton
                    type="button"
                    onClick={this.onClickLike}
                    isActive={isLikeActive}
                  >
                    <LikeIcon isActive={isLikeActive} />
                    <LikeText isActive={isLikeActive}>Like</LikeText>
                  </LikeButton>

                  <DisLikeButton
                    type="button"
                    onClick={this.onClickDisLike}
                    isActive={isDisLikeActive}
                  >
                    <DisLikeIcon isActive={isDisLikeActive} />
                    <DisLikeText isActive={isDisLikeActive}>
                      Dislike
                    </DisLikeText>
                  </DisLikeButton>

                  <SaveButton
                    type="button"
                    onClick={onClickSave}
                    isActive={isVideoSaved}
                  >
                    <SaveIcon isActive={isVideoSaved} />
                    <SaveText isActive={isVideoSaved}>
                      {isVideoSaved ? 'Saved' : 'Save'}
                    </SaveText>
                  </SaveButton>
                </VideoItemDetailsLikeDislikeSaveContainer>
              </VideoItemDetailsViewsDateLikeDislikeSaveContainer>

              <HorizontalLine />

              <ChannelNameProfileSubscribersContainer>
                <ProfileImage src={profileImageUrl} alt="channel logo" />
                <ChannelNameSubscribersContainer>
                  <ChannelName isDarkTheme={isDarkTheme}>{name}</ChannelName>
                  <Subscribers>{subscriberCount} subscribers</Subscribers>
                </ChannelNameSubscribersContainer>
              </ChannelNameProfileSubscribersContainer>

              <Description isDarkTheme={isDarkTheme}>{description}</Description>
            </VideoItemDetailsBodyContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }

  renderVideoItemDetailsFailureView = () => (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <VideoItemDetailsFailureViewContainer isDarkTheme={isDarkTheme}>
            <VideoItemDetailsFailureImg
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <VideoItemDetailsFailureTitle isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong
            </VideoItemDetailsFailureTitle>
            <VideoItemDetailsFailureDescription isDarkTheme={isDarkTheme}>
              We are having some trouble to complete your request.
              <br />
              Please try again.
            </VideoItemDetailsFailureDescription>
            <VideoItemDetailsFailureRetryButton
              type="button"
              onClick={this.getVideoItemDetails}
            >
              Retry
            </VideoItemDetailsFailureRetryButton>
          </VideoItemDetailsFailureViewContainer>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )

  renderVideoItemDetailsLoadingView = () => (
    <VideoItemDetailsLoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </VideoItemDetailsLoaderContainer>
  )

  renderVideoItemDetailsBodyView = () => {
    const {apiState} = this.state

    switch (apiState) {
      case apiConstants.success:
        return this.renderVideoItemDetailsSuccessView()
      case apiConstants.failure:
        return this.renderVideoItemDetailsFailureView()
      case apiConstants.loading:
        return this.renderVideoItemDetailsLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <VideoItemDetailsContainer
              data-testid="videoItemDetails"
              isDarkTheme={isDarkTheme}
            >
              <Header />
              <VideoItemDetailsSidebarBodyContainer>
                <Sidebar />
                {this.renderVideoItemDetailsBodyView()}
              </VideoItemDetailsSidebarBodyContainer>
            </VideoItemDetailsContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }
}

export default VideoItemDetails
