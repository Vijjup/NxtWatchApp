import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  VideoListItemContainer,
  VideoItemThumbNailImage,
  VideoItemProfileDetailsContainer,
  VideoProfileImage,
  VideoDetailsContainer,
  VideoTitle,
  VideoChannelName,
  VideoViewsDateContainer,
  VideoViews,
  Dot,
  VideoPublishedDate,
} from './styledHomeVideoListItem'

const HomeVideoListItem = props => {
  const {videoListItem} = props
  const {
    id,
    title,
    thumbNailUrl,
    name,
    profileImageUrl,
    viewCount,
    publishedAt,
  } = videoListItem

  const formattedDate = formatDistanceToNow(new Date(publishedAt)).split(' ')[1]

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <VideoListItemContainer isDarkTheme={isDarkTheme}>
              <VideoItemThumbNailImage
                src={thumbNailUrl}
                alt="video thumbnail"
              />
              <VideoItemProfileDetailsContainer>
                <VideoProfileImage src={profileImageUrl} alt={name} />
                <VideoDetailsContainer>
                  <VideoTitle isDarkTheme={isDarkTheme}>{title}</VideoTitle>
                  <VideoChannelName isDarkTheme={isDarkTheme}>
                    {name}
                  </VideoChannelName>
                  <VideoViewsDateContainer>
                    <VideoViews isDarkTheme={isDarkTheme}>
                      {viewCount} views
                    </VideoViews>
                    <Dot isDarkTheme={isDarkTheme}>.</Dot>
                    <VideoPublishedDate isDarkTheme={isDarkTheme}>
                      {formattedDate} years ago
                    </VideoPublishedDate>
                  </VideoViewsDateContainer>
                </VideoDetailsContainer>
              </VideoItemProfileDetailsContainer>
            </VideoListItemContainer>
          </Link>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default HomeVideoListItem
