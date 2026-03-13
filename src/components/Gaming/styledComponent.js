import styled from 'styled-components'
import {SiYoutubegaming} from 'react-icons/si'

export const GamingContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`

export const GamingSidebarBodyContainer = styled.div`
  display: flex;
  height: 100vh;
`

export const GamingBodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  overflow-y: scroll;
  width: 100%;
`

export const GamingIconTitleContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 4vh;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ebebeb')};
`

export const GamingIconContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#383838' : '#d7dfe9')};
  border-radius: 50%;
  height: 11vh;
  width: 11vh;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 3vw;
`

export const GamingIcon = styled(SiYoutubegaming)`
  color: #ff0000;
  font-size: 5vh;
`

export const GamingTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#0f0f0f')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-left: 2vw;
`

export const GamingVideosListContainer = styled.ul`
  list-style-type: none;
  padding: 5vh 4.5vw;
  display: flex;
  flex-wrap: wrap;
`

export const GamingFailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 87vh;
  width: 100%;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f4f4f4')};
`

export const GamingFailureImg = styled.img`
  height: 40vh;
`

export const GamingFailureTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#313131')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-bottom: 10px;
`

export const GamingFailureDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#424242')};
  font-size: 2.3vh;
  line-height: 1.8;
  font-family: 'Roboto';
  margin-top: 0px;
  text-align: center;
`

export const GamingFailureRetryButton = styled.button`
  border: none;
  cursor: pointer;
  outline: none;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-family: 'Roboto';
  height: 5vh;
  width: 5vw;
  text-align: center;
  padding: 1.3vh;
  border-radius: 5px;
`

export const GamingLoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 5vh;
  width: 100%;
  background: transparent;
`
