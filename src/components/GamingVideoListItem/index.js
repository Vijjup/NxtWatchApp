import {Link} from 'react-router-dom'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  GamingVideoListItemContainer,
  GamingListImage,
  GamingVideoDetailsContainer,
  GamingVideoItemTitle,
  GamingVideoViews,
} from './styledComponent'

const GamingVideoListItem = props => {
  const {gamingVideoItem} = props
  const {id, title, thumbNailUrl, viewCount} = gamingVideoItem

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
            <GamingVideoListItemContainer isDarkTheme={isDarkTheme}>
              <GamingListImage src={thumbNailUrl} alt="video thumbnail" />
              <GamingVideoDetailsContainer>
                <GamingVideoItemTitle isDarkTheme={isDarkTheme}>
                  {title}
                </GamingVideoItemTitle>
                <GamingVideoViews isDarkTheme={isDarkTheme}>
                  {viewCount} Watching Worldwide
                </GamingVideoViews>
              </GamingVideoDetailsContainer>
            </GamingVideoListItemContainer>
          </Link>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default GamingVideoListItem
