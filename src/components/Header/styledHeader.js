import styled from 'styled-components'
import {FaMoon} from 'react-icons/fa'
import {IoSunnyOutline} from 'react-icons/io5'

export const StyledNavBar = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  height: 10vh;
  background-color: ${props => (props.isDarkTheme ? '#313131' : '#ffffff')};
`

export const StyledNavBarLogo = styled.img`
  height: 4.5vh;
  margin-left: 1.8vw;
  flex-shrink: 1;
  cursor: pointer;
`

export const NavThemeProfileLogoutContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 1.8vw;
`

export const NavThemeBtn = styled.button`
  background: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  flex-shrink: 1;
`

export const NavThemeMoonLogo = styled(FaMoon)`
  font-size: 1.8vw;
  margin-top: 5px;
  color: #231f20;
`

export const NavThemeSunLogo = styled(IoSunnyOutline)`
  font-size: 1.8vw;
  margin-top: 5px;
  color: #ffffff;
`

export const NavProfileImg = styled.img`
  height: 4vh;
  margin: 0px 20px 0px 15px;
  flex-shrink: 1;
`

export const NavLogoutBtn = styled.button`
  border: 2px solid ${props => (props.isDarkTheme ? '#cccccc' : '#3b82f6')};
  outline: none;
  cursor: pointer;
  background: transparent;
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#3b82f6')};
  font-size: 1.8vh;
  font-weight: 700;
  font-family: 'Roboto';
  text-align: center;
  height: 4.5vh;
  width: 7vw;
  min-width: 80px;
`

export const PopupContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#383838' : '#ffffff')};
  border-radius: 16px;
  border: none;
  min-height: 25vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const PopupText = styled.p`
  color: ${props => (props.isDarkTheme ? '#ebebeb' : '#616e7c')};
  font-family: 'Roboto';
  font-size: 15px;
  margin-bottom: 5vh;
`

export const CancelConfirmBtnsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const CancelBtn = styled.button`
  background: transparent;
  text-align: center;
  cursor: pointer;
  outline: none;
  border: 2px solid #cccccc;
  height: 5vh;
  width: 6vw;
  min-width: 90px;
  color: #909090;
  font-size: 2.1vh;
  font-weight: 700;
  font-family: 'Roboto';
  margin-right: 2vw;
`

export const ConfirmBtn = styled.button`
  background-color: #3b82f6;
  text-align: center;
  cursor: pointer;
  outline: none;
  border: none;
  height: 5vh;
  width: 6vw;
  min-width: 90px;
  color: #ffffff;
  font-size: 2.1vh;
  font-weight: 700;
  font-family: 'Roboto';
`
