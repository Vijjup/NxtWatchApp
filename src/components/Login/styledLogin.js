import styled from 'styled-components'

export const StyledLoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.isDarkTheme ? '#181818' : '#f9f9f9')};
`

export const StyledLoginCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 4px 16px ${props => (props.isDarkTheme ? 'none' : '#e2e8f0')};
  width: 30vw;
  min-height: 60vh;
  background-color: ${props => (props.isDarkTheme ? '#000000' : '#ffffff')};
  border-radius: 10px;
`

export const StyledLoginLogo = styled.img`
  height: 5vh;
  width: 11vw;
  margin-top: 3vh;
  margin-bottom: 4vh;
  align-self: center;
`

export const StyledLoginFormContainer = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const StyledLoginFormLable = styled.label`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#64748b')};
  font-size: 12px;
  font-weight: 600;
  font-family: 'Roboto';
  margin-bottom: 5px;
  margin-top: 30px;
  align-self: flex-start;
`

export const StyledLoginFormInput = styled.input`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#0f0f0f')};
  font-size: 14px;
  font-family: 'Roboto';
  height: 5vh;
  width: 23vw;
  border: 2px solid ${props => (props.isDarkTheme ? '#cccccc' : '#e2e8f0')};
  padding: 15px;
  outline: none;
  background: transparent;
`

export const StyledLoginShowPasswordContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 7px;
  align-self: flex-start;
`

export const StyledCheckbox = styled.input`
  background-color: ${props => (props.isDarkTheme ? '#ffffff' : '#000000')};
`

export const StyledLoginCheckboxLabel = styled.label`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#181818')};
  font-size: 14px;
  font-family: 'Roboto';
  margin-left: 5px;
`

export const StyledLoginButton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 13px;
  font-family: 'Roboto';
  font-weight: 600;
  height: 5vh;
  width: 23vw;
  border: none;
  cursor: pointer;
  outline: none;
  border-radius: 6px;
  text-align: center;
  margin-top: 30px;
`

export const StyledLoginError = styled.p`
  color: #ff0b37;
  font-size: 12px;
  font-family: 'Roboto';
  margin-top: 5px;
  align-self: flex-start;
`
