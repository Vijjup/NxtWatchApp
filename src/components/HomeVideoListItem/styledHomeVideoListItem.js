import styled from 'styled-components'

export const VideoListItemContainer = styled.li`
  display: flex;
  flex-direction: column;
  margin-bottom: 6vh;
  flex-grow: 1;
  margin-right: 3vw;
`

export const VideoItemThumbNailImage = styled.img`
  height: 30vh;
  width: 24vw;
`

export const VideoItemProfileDetailsContainer = styled.div`
  display: flex;
  width: 24vw;
  margin-top: 2vh;
`

export const VideoProfileImage = styled.img`
  height: 4.5vh;
  width: 4.5vh;
  margin-right: 1vw;
`

export const VideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const VideoTitle = styled.p`
  font-size: 2.1vh;
  font-family: 'Roboto';
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#181818')};
  font-weight: 500;
  margin-bottom: 0px;
  margin-top: 0px;
`

export const VideoChannelName = styled.p`
  font-size: 2vh;
  font-family: 'Roboto';
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#424242')};
  margin-bottom: 0px;
  margin-top: 6px;
`

export const VideoViewsDateContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 0px;
`

export const VideoViews = styled.p`
  font-size: 2vh;
  font-family: 'Roboto';
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#424242')};
  margin-right: 0.5vw;
`

export const Dot = styled.span`
  font-size: 2.8vh;
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#313131')};
  font-weight: 900;
  margin-bottom: 1.5vh;
`

export const VideoPublishedDate = styled.p`
  font-size: 2vh;
  font-family: 'Roboto';
  color: ${props => (props.isDarkTheme ? '#94a3b8' : '#424242')};
  margin-left: 0.5vw;
`
