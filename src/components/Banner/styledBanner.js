import styled from 'styled-components'
import {IoIosClose} from 'react-icons/io'

export const BannerContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
`
export const BannerWebsiteLogoCloseBtnContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-item: center;
`
export const BannerWebsiteLogo = styled.img`
  height: 4vh;
`
export const BannerCloseIcon = styled(IoIosClose)`
  font-size: 3.6vh;
  cursor: pointer;
`
export const BannerText = styled.p`
  color: #383838;
  font-size: 2.3vh;
  font-family: 'Roboto';
  font-weight: 500;
  width: 21vw;
  margin-top: 3vh;
  margin-bottom: 4vh;
`
export const BannerGetNowBtn = styled.button`
  height: 5vh;
  width: 8vw;
  border: 2px solid #7e858e;
  color: #000000;
  font-size: 2vh;
  font-weight: 600;
  font-family: 'Roboto';
  text-align: center;
  outline: none;
  cursor: pointer;
  background: transparent;
`
