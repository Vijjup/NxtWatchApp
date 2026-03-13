import styled from 'styled-components'
import {HiFire} from 'react-icons/hi2'

export const TrendingContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`
export const TrendingSidebarBodyContainer = styled.div`
  display: flex;
  height: 100vh;
`
export const TrendingBodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
  overflow-y: scroll;
  width: 100%;
`
export const TrendingIconTitleContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 4vh;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ebebeb')};
`

export const TrendingIconContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#424242' : '#d7dfe9')};
  border-radius: 50%;
  height: 11vh;
  width: 5vw;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 3vw;
`

export const TrendingIcon = styled(HiFire)`
  color: #ff0000;
  font-size: 5vh;
`
export const TrendingTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f1f1f1' : '#0f0f0f')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-left: 2vw;
`
export const TrendingVideosListContainer = styled.ul`
  list-style-type: none;
  padding: 5vh 4.5vw;
  display: flex;
  flex-direction: column;
`
export const TrendingFailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 87vh;
  width: 100%;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f4f4f4')};
`
export const TrendingFailureImg = styled.img`
  height: 40vh;
`
export const TrendingFailureTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f1f1f1' : '#313131')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-bottom: 10px;
`

export const TrendingFailureDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#e2e8f0' : '#424242')};
  font-size: 2.3vh;
  line-height: 1.8;
  font-family: 'Roboto';
  margin-top: 0px;
  text-align: center;
`
export const TrendingFailureRetryButton = styled.button`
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
export const TrendingLoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 5vh;
  width: 100%;
  background: transparent;
`
