import {formatDistanceToNow} from 'date-fns'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  SavedVideoItem,
  SavedVideoLinkItem,
  SavedVideoThumbnail,
  SavedVideoContentContainer,
  SavedVideoTitle,
  SavedVideoChannelName,
  SavedVideoViewsDateContainer,
  SavedVideoViews,
  Dot,
  SavedVideoDate,
} from './styledComponent'

const SavedVideoListItem = props => {
  const {savedVideoDetails} = props
  const {
    id,
    thumbnailUrl,
    title,
    name,
    viewCount,
    publishedAt,
  } = savedVideoDetails

  const formattedTime = formatDistanceToNow(new Date(publishedAt)).split(' ')[1]

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <SavedVideoItem>
            <SavedVideoLinkItem to={`/videos/${id}`}>
              <SavedVideoThumbnail src={thumbnailUrl} alt="video thumbnail" />
              <SavedVideoContentContainer>
                <SavedVideoTitle isDarkTheme={isDarkTheme}>
                  {title}
                </SavedVideoTitle>
                <SavedVideoChannelName isDarkTheme={isDarkTheme}>
                  {name}
                </SavedVideoChannelName>
                <SavedVideoViewsDateContainer>
                  <SavedVideoViews>{viewCount} views</SavedVideoViews>
                  <Dot>.</Dot>
                  <SavedVideoDate>{formattedTime} years ago</SavedVideoDate>
                </SavedVideoViewsDateContainer>
              </SavedVideoContentContainer>
            </SavedVideoLinkItem>
          </SavedVideoItem>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default SavedVideoListItem
