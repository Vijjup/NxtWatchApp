import styled from 'styled-components'

export const TrendingVideoListItemContainer = styled.li`
  display: flex;
  margin-bottom: 8vh;
`

export const TrendingListImage = styled.img`
  height: 35vh;
  width: 30vw;
  margin-right: 2vw;
`

export const TrendingVideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 40vw;
`

export const TrendingVideoItemTitle = styled.h1`
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#212121')};
  font-size: 3vh;
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 10px;
`

export const TrendingVideoChannelName = styled.p`
  color: ${props => (props.isDarkTheme ? '#cccccc' : '#909090')};
  font-size: 2.2vh;
  margin-top: 0px;
  font-family: 'Roboto';
  margin-bottom: 0px;
`

export const TrendingViewsDateContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`

export const TrendingVideoViews = styled.p`
  color: ${props => (props.isDarkTheme ? '#cccccc' : '#909090')};
  font-size: 2.2vh;
  font-family: 'Roboto';
`

export const Dot = styled.span`
  font-size: 2.8vh;
  color: ${props => (props.isDarkTheme ? '#cccccc' : '#909090')};
  font-weight: 900;
  margin-bottom: 1.5vh;
  margin-right: 0.5vw;
  margin-left: 0.5vw;
`

export const TrendingVideoDate = styled.p`
  color: ${props => (props.isDarkTheme ? '#cccccc' : '#909090')};
  font-size: 2.2vh;
  font-family: 'Roboto';
`
