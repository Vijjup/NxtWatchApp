import styled from 'styled-components'

export const GamingVideoListItemContainer = styled.li`
  display: flex;
  flex-direction: column;
  margin-bottom: 6vh;
  margin-right: 3vw;
  width: 20vw;
  flex-grow: 1;
  background-color: ${props => (props.isDarkTheme ? '#181818' : 'transparent')};
`
export const GamingListImage = styled.img`
  height: 50vh;
  width: 20vw;
  border-radius: 10px;
  margin-bottom: 10px;
`
export const GamingVideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 20vw;
`
export const GamingVideoItemTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#ffffff' : '#212121')};
  font-size: 2.2vh;
  font-family: 'Roboto';
  font-weight: 600;
`
export const GamingVideoViews = styled.p`
  color: ${props => (props.isDarkTheme ? '#cbd5e1' : '#212121')};
  font-size: 2vh;
  font-family: 'Roboto';
  margin-top: 0px;
`
