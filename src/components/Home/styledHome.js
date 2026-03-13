import styled from 'styled-components'
import {IoSearchOutline} from 'react-icons/io5'

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
`

export const HomeBodyContainer = styled.div`
  display: flex;
  height: 87vh;
`

export const BodyBannerContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${props => (props.isDarkTheme ? '#000000' : '#f1f5f9')};
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
`

export const SearchBarIconContainer = styled.div`
  height: 5vh;
  width: 27vw;
  border: 1.5px solid #909090;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px;
`

export const SearchInputBox = styled.input`
  background-color: transparent;
  height: 100%;
  width: 24vw;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#181818')};
  font-size: 2.2vh;
  font-family: 'Roboto';
  padding: 0px 1vw;
  outline: none;
  border: none;
  border-right: 1px solid #909090;
`

export const SearchButtonContainer = styled.button`
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#e2e8f0')};
  outline: none;
  border: none;
  cursor: pointer;
`

export const SearchIcon = styled(IoSearchOutline)`
  font-size: 2.2vh;
  width: 3.5vw;
  color: ${props => (props.isDarkTheme ? '#ebebeb' : '#606060')};
`

export const HomeVideosListContainer = styled.ul`
  list-style-type: none;
  margin-left: 0px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 0px 20px;
  flex-wrap: wrap;
  width: 100%;
`

export const HomeFailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
`

export const HomeFailureImage = styled.img`
  height: 40vh;
  width: 25vw;
`

export const HomeFailureTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
  font-size: 4.5vh;
  font-family: 'Roboto';
`

export const HomeFailureDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#424242')};
  font-size: 2.3vh;
  line-height: 1.8;
  font-family: 'Roboto';
  margin-top: 0px;
  text-align: center;
`

export const HomeFailureRetryBtn = styled.button`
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
`

export const HomeLoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 30px;
  background: transparent;
`

export const HomeNoVideosViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
`

export const HomeNoVideosImage = styled.img`
  height: 40vh;
  width: 25vw;
`

export const HomeNoVideosTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
  font-size: 4.5vh;
  font-family: 'Roboto';
`

export const HomeNoVideosDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#424242')};
  font-size: 2.3vh;
  line-height: 1.8;
  font-family: 'Roboto';
  margin-top: 0px;
  text-align: center;
`

export const HomeNoVideosRetryBtn = styled.button`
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
`
