import {Component} from 'react'

import Cookies from 'js-cookie'
import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  StyledLoginContainer,
  StyledLoginCardContainer,
  StyledLoginLogo,
  StyledLoginFormContainer,
  StyledLoginFormLable,
  StyledLoginFormInput,
  StyledLoginShowPasswordContainer,
  StyledCheckbox,
  StyledLoginCheckboxLabel,
  StyledLoginButton,
  StyledLoginError,
} from './styledLogin'

class Login extends Component {
  state = {
    username: '',
    password: '',
    isErrorMsgDisplayed: false,
    errorMsg: '',
    isShowPasswordClicked: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSuccessApiLoginRequest = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onClickLogin = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const userDetails = {username, password}

    const loginUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(loginUrl, options)
    const data = await response.json()

    if (response.ok) {
      this.onSuccessApiLoginRequest(data.jwt_token)
    } else {
      this.setState({isErrorMsgDisplayed: true, errorMsg: data.error_msg})
    }
  }

  onClickShowPassword = () => {
    this.setState(prevState => ({
      isShowPasswordClicked: !prevState.isShowPasswordClicked,
    }))
  }

  render() {
    const {
      username,
      password,
      isErrorMsgDisplayed,
      errorMsg,
      isShowPasswordClicked,
    } = this.state

    if (Cookies.get('jwt_token') !== undefined) {
      const {history} = this.props
      history.replace('/')
    }

    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <StyledLoginContainer isDarkTheme={isDarkTheme}>
              <StyledLoginCardContainer isDarkTheme={isDarkTheme}>
                <StyledLoginLogo
                  src={
                    isDarkTheme
                      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  }
                  alt="website logo"
                />
                <StyledLoginFormContainer onSubmit={this.onClickLogin}>
                  <StyledLoginFormLable
                    htmlFor="inputUsername"
                    isDarkTheme={isDarkTheme}
                  >
                    USERNAME
                  </StyledLoginFormLable>
                  <StyledLoginFormInput
                    id="inputUsername"
                    type="text"
                    placeholder="Username"
                    onChange={this.onChangeUsername}
                    value={username}
                    isDarkTheme={isDarkTheme}
                  />
                  <StyledLoginFormLable
                    htmlFor="inputPassword"
                    isDarkTheme={isDarkTheme}
                  >
                    PASSWORD
                  </StyledLoginFormLable>
                  <StyledLoginFormInput
                    id="inputPassword"
                    type={isShowPasswordClicked ? 'text' : 'password'}
                    placeholder="Password"
                    onChange={this.onChangePassword}
                    value={password}
                    isDarkTheme={isDarkTheme}
                  />
                  <StyledLoginShowPasswordContainer>
                    <StyledCheckbox
                      type="checkbox"
                      id="loginCheckbox"
                      onChange={this.onClickShowPassword}
                      checked={isShowPasswordClicked}
                    />
                    <StyledLoginCheckboxLabel
                      htmlFor="loginCheckbox"
                      isDarkTheme={isDarkTheme}
                    >
                      Show Password
                    </StyledLoginCheckboxLabel>
                  </StyledLoginShowPasswordContainer>
                  <StyledLoginButton type="submit">Login</StyledLoginButton>
                  {isErrorMsgDisplayed && (
                    <StyledLoginError isDarkTheme={isDarkTheme}>
                      *{errorMsg}
                    </StyledLoginError>
                  )}
                </StyledLoginFormContainer>
              </StyledLoginCardContainer>
            </StyledLoginContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }
}

export default Login
