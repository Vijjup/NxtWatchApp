import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  TrendingVideoListItemContainer,
  TrendingListImage,
  TrendingVideoDetailsContainer,
  TrendingVideoItemTitle,
  TrendingVideoChannelName,
  TrendingViewsDateContainer,
  TrendingVideoViews,
  Dot,
  TrendingVideoDate,
} from './styledComponent'

const TrendingVideoListItem = props => {
  const {trendingVideoItem} = props
  const {
    id,
    title,
    thumbNailUrl,
    name,
    viewCount,
    publishedAt,
  } = trendingVideoItem

  const formattedDateToNow = formatDistanceToNow(new Date(publishedAt)).split(
    ' ',
  )[1]

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <TrendingVideoListItemContainer>
              <TrendingListImage src={thumbNailUrl} alt="video thumbnail" />
              <TrendingVideoDetailsContainer>
                <TrendingVideoItemTitle isDarkTheme={isDarkTheme}>
                  {title}
                </TrendingVideoItemTitle>
                <TrendingVideoChannelName isDarkTheme={isDarkTheme}>
                  {name}
                </TrendingVideoChannelName>
                <TrendingViewsDateContainer>
                  <TrendingVideoViews isDarkTheme={isDarkTheme}>
                    {viewCount} views
                  </TrendingVideoViews>
                  <Dot isDarkTheme={isDarkTheme}>.</Dot>
                  <TrendingVideoDate isDarkTheme={isDarkTheme}>
                    {formattedDateToNow} years ago
                  </TrendingVideoDate>
                </TrendingViewsDateContainer>
              </TrendingVideoDetailsContainer>
            </TrendingVideoListItemContainer>
          </Link>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default TrendingVideoListItem
