import styled, {css} from 'styled-components'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'

export const VideoItemDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`

export const VideoItemDetailsSidebarBodyContainer = styled.div`
  display: flex;
  height: 100vh;
`

export const VideoItemDetailsBodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  width: 100%;
  padding: 3.5vh 1.6vw;
  min-height: 100vh;
`

export const VideoItemDetailsTitle = styled.p`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#383838')};
  font-size: 2.5vh;
  font-family: 'Roboto';
  margin-top: 5vh;
  margin-bottom: 2vh;
`

export const VideoItemDetailsViewsDateLikeDislikeSaveContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
`

export const VideoItemDetailsViewsDateContainer = styled.div`
  display: flex;
  align-items: center;
`

export const VideoItemDetailsViews = styled.p`
  color: #909090;
  font-size: 2.2vh;
  font-family: 'Roboto';
`

export const Dot = styled.span`
  font-size: 2.8vh;
  color: #909090;
  font-weight: 900;
  margin: 0 0.5vw;
`

export const VideoItemDetailsDate = styled.p`
  color: #909090;
  font-size: 2.2vh;
  font-family: 'Roboto';
`

export const VideoItemDetailsLikeDislikeSaveContainer = styled.div`
  display: flex;
  align-items: center;
`

const ButtonStyle = css`
  background: transparent;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
  border: none;
  cursor: pointer;
  outline: none;
  display: flex;
  align-items: center;
  margin-right: 0.6vw;
`

const IconStyle = css`
  color: inherit;
  font-size: 3vh;
  margin-right: 0.3vw;
`

const IconText = css`
  color: inherit;
  font-size: 2vh;
  font-family: 'Roboto';
`

export const LikeButton = styled.button`
  ${ButtonStyle}
`

export const LikeIcon = styled(AiOutlineLike)`
  ${IconStyle}
`

export const LikeText = styled.p`
  ${IconText}
`

export const DisLikeButton = styled.button`
  ${ButtonStyle}
`

export const DisLikeIcon = styled(AiOutlineDislike)`
  ${IconStyle}
`

export const DisLikeText = styled.p`
  ${IconText}
`

export const SaveButton = styled.button`
  ${ButtonStyle}
`

export const SaveIcon = styled(MdPlaylistAdd)`
  ${IconStyle}
`

export const SaveText = styled.p`
  ${IconText}
`

export const HorizontalLine = styled.hr`
  border: 1px solid #d7dfe9;
  width: 100%;
`

export const ChannelNameProfileSubscribersContainer = styled.div`
  display: flex;
  align-items: center;
`

export const ProfileImage = styled.img`
  height: 6vh;
  width: 3vw;
  border-radius: 50%;
  margin-right: 1vw;
`

export const ChannelNameSubscribersContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const ChannelName = styled.p`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#212121')};
  margin-bottom: 0;
  font-size: 2vh;
  font-family: 'Roboto';
`

export const Subscribers = styled.p`
  color: #616e7c;
  font-size: 2vh;
  font-family: 'Roboto';
  margin-top: 1vh;
`

export const Description = styled.p`
  color: ${props => (props.isDarkTheme ? '#f1f5f9' : '#616e7c')};
  font-size: 2.2vh;
  font-weight: 500;
  font-family: 'Roboto';
  margin-top: 2vh;
`

export const VideoItemDetailsFailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 87vh;
  width: 100%;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f4f4f4')};
`

export const VideoItemDetailsFailureImg = styled.img`
  height: 40vh;
`

export const VideoItemDetailsFailureTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#313131')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-bottom: 10px;
`

export const VideoItemDetailsFailureDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#e2e8f0' : '#424242')};
  font-size: 2.3vh;
  line-height: 1.8;
  font-family: 'Roboto';
  margin-top: 0;
  text-align: center;
`

export const VideoItemDetailsFailureRetryButton = styled.button`
  border: none;
  cursor: pointer;
  outline: none;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-family: 'Roboto';
  min-height: 40px;
  min-width: 80px;
  padding: 1.3vh 1vw;
  border-radius: 5px;
`

export const VideoItemDetailsLoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 5vh;
  width: 100%;
`
