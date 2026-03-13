import {withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'

import 'reactjs-popup/dist/index.css'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  StyledNavBar,
  StyledNavBarLogo,
  NavThemeProfileLogoutContainer,
  NavThemeBtn,
  NavThemeSunLogo,
  NavThemeMoonLogo,
  NavProfileImg,
  NavLogoutBtn,
  PopupContainer,
  PopupText,
  CancelConfirmBtnsContainer,
  CancelBtn,
  ConfirmBtn,
} from './styledHeader'

const Header = props => {
  const onClickWebsiteLogo = () => {
    const {history} = props
    history.replace('/')
  }

  return (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme, changeTheme} = value

        const onClickTheme = () => {
          changeTheme()
        }

        const onClickLogout = () => {
          const {history} = props
          Cookies.remove('jwt_token')
          history.replace('/login')
        }

        return (
          <StyledNavBar isDarkTheme={isDarkTheme}>
            <StyledNavBarLogo
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
              }
              alt="website logo"
              onClick={onClickWebsiteLogo}
            />

            <NavThemeProfileLogoutContainer>
              <NavThemeBtn
                type="button"
                data-testid="theme"
                onClick={onClickTheme}
              >
                {isDarkTheme ? <NavThemeSunLogo /> : <NavThemeMoonLogo />}
              </NavThemeBtn>

              <NavProfileImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
              />

              <Popup
                modal
                trigger={
                  <NavLogoutBtn type="button" isDarkTheme={isDarkTheme}>
                    Logout
                  </NavLogoutBtn>
                }
              >
                {close => (
                  <PopupContainer isDarkTheme={isDarkTheme}>
                    <PopupText isDarkTheme={isDarkTheme}>
                      Are you sure you want to logout?
                    </PopupText>
                    <CancelConfirmBtnsContainer>
                      <CancelBtn type="button" onClick={() => close()}>
                        Cancel
                      </CancelBtn>
                      <ConfirmBtn type="button" onClick={onClickLogout}>
                        Confirm
                      </ConfirmBtn>
                    </CancelConfirmBtnsContainer>
                  </PopupContainer>
                )}
              </Popup>
            </NavThemeProfileLogoutContainer>
          </StyledNavBar>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )
}

export default withRouter(Header)
