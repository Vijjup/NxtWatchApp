import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SavedVideoItem = styled.li`
  margin-bottom: 3vh;
`

export const SavedVideoLinkItem = styled(Link)`
  display: flex;
  text-decoration: none;
`

export const SavedVideoThumbnail = styled.img`
  height: 25vh;
  width: 28vw;
  margin-right: 1.2vw;
  object-fit: cover;
`

export const SavedVideoContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`

export const SavedVideoTitle = styled.p`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#181818')};
  font-size: 2.4vh;
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 1vh;
  line-height: 1.5;
`

export const SavedVideoChannelName = styled.p`
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#475569')};
  font-size: 2vh;
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 1vh;
`

export const SavedVideoViewsDateContainer = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
`

export const SavedVideoViews = styled.p`
  color: #64748b;
  font-size: 2vh;
  font-family: 'Roboto';
  margin-top: 0px;
`

export const Dot = styled.span`
  font-size: 2.6vh;
  color: #64748b;
  font-weight: 900;
  margin-left: 0.4vw;
  margin-right: 0.4vw;
  margin-bottom: 2.2vh;
`

export const SavedVideoDate = styled.p`
  color: #64748b;
  font-size: 2vh;
  font-family: 'Roboto';
  margin-top: 0px;
`
