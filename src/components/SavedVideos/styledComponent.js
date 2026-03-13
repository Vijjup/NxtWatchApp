import styled from 'styled-components'
import {MdPlaylistAdd} from 'react-icons/md'

export const SavedVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`

export const SavedVideosSidebarBodyContainer = styled.div`
  display: flex;
  height: 100vh;
`

export const SavedVideosBodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  width: 100%;
  height: 100%;
  overflow-y: auto;
`

export const SavedVideosTitleContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: ${props => (props.isDarkTheme ? '#212121' : '#ebebeb')};
  padding: 4vh 2vw;
`

export const SavedVideosIconContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.isDarkTheme ? '#000000' : '#d7dfe9')};
  border-radius: 50%;
  height: 8vh;
  width: 8vh;
  margin-right: 1vw;
`

export const SavedVideosIcon = styled(MdPlaylistAdd)`
  color: #ff0000;
  font-size: 3.5vh;
`

export const SavedVideosTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#1e293b')};
  font-size: 4vh;
  font-family: 'Roboto';
`

export const SavedVideosListContainer = styled.ul`
  list-style-type: none;
  padding-left: 0px;
  margin: 0px;
  padding: 3vh 2vw;
`

export const NoSavedVideosViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`

export const NoSavedVideosImg = styled.img`
  height: 45vh;
  width: 32vw;
`

export const NoSavedVideosTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f8fafc' : '#181818')};
  font-size: 4vh;
  font-family: 'Roboto';
  margin-bottom: 0px;
  margin-top: 3vh;
`

export const NoSavedVideosDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#475569')};
  font-size: 2.4vh;
  font-family: 'Roboto';
  margin-top: 1.5vh;
`
