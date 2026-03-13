import styled from 'styled-components'
import {MdHome, MdPlaylistAdd} from 'react-icons/md'
import {HiFire} from 'react-icons/hi2'
import {SiYoutubegaming} from 'react-icons/si'

export const SidebarContainer = styled.div`
  height: 100vh;
  width: 16vw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${props => (props.isDarkTheme ? '#313131' : '#ffffff')};
`

export const SidebarTabItemsContainer = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  margin-left: 0px;
  padding: 0px;
  list-style-type: none;
`

export const SidebarTabButtonContainer = styled.li`
  border: none;
  cursor: pointer;
  outline: none;
  background-color: ${props => {
    if (props.isDarkTheme) {
      return props.isTabActive ? '#606060' : 'transparent'
    }
    return props.isTabActive ? '#f1f1f1' : '#ffffff'
  }};
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 6vh;
  padding-left: 1.5vw;
`

const sidebarCommonIconStyles = props => {
  let color
  if (props.isDarkTheme) {
    color = props.isTabActive ? '#ff0000' : '#7e858e'
  } else {
    color = props.isTabActive ? '#ff0000' : '#606060'
  }

  return `
    font-size: 2.7vh;
    margin-right: 1vw;
    color: ${color};
    flex-shrink: 0;
  `
}

export const SidebarHomeIcon = styled(MdHome)`
  ${props => sidebarCommonIconStyles(props)}
`

export const SidebarTrendingIcon = styled(HiFire)`
  ${props => sidebarCommonIconStyles(props)}
`

export const SidebarGamingIcon = styled(SiYoutubegaming)`
  ${props => sidebarCommonIconStyles(props)}
`

export const SidebarSavedVideosIcon = styled(MdPlaylistAdd)`
  ${props => sidebarCommonIconStyles(props)}
`

export const SidebarIconText = styled.p`
  color: ${props => {
    if (props.isDarkTheme) {
      return props.isTabActive ? '#ffffff' : '#ebebeb'
    }
    return props.isTabActive ? '#181818' : '#383838'
  }};
  font-size: 2.2vh;
  font-weight: ${props => (props.isTabActive ? '700' : '500')};
  font-family: 'Roboto';
  margin-right: 1.5vw;
  flex-shrink: 1;
`

export const SidebarFooterContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0px 1.5vw;
`

export const SidebarContactUsTitle = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
  font-size: 2.5vh;
  font-weight: 600;
  font-family: 'Roboto';
`

export const SidebarFooterLogosContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`

export const SidebarFacebookImage = styled.img`
  height: 4.5vh;
`

export const SidebarTwitterImage = styled.img`
  height: 4.5vh;
  margin: 0px 1.4vw;
`

export const SidebarLinkedinImage = styled.img`
  height: 4.5vh;
`

export const SidebarFooterDescription = styled.p`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#1e293b')};
  font-size: 2.2vh;
  line-height: 1.3;
  font-weight: 500;
  font-family: 'Roboto';
  margin-right: 4vw;
`
