import {
  BannerContainer,
  BannerWebsiteLogoCloseBtnContainer,
  BannerWebsiteLogo,
  BannerCloseIcon,
  BannerText,
  BannerGetNowBtn,
} from './styledBanner'

const Banner = props => {
  const {onClickedCloseIcon, isBannerDisplayed} = props

  const onClickCloseIcon = () => {
    onClickedCloseIcon()
  }

  return (
    isBannerDisplayed && (
      <BannerContainer data-testid="banner">
        <BannerWebsiteLogoCloseBtnContainer>
          <BannerWebsiteLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
          />
          <BannerCloseIcon data-testid="close" onClick={onClickCloseIcon} />
        </BannerWebsiteLogoCloseBtnContainer>
        <BannerText>Buy Nxt Watch Premium prepaid plans with UPI</BannerText>
        <BannerGetNowBtn type="button">GET IT NOW</BannerGetNowBtn>
      </BannerContainer>
    )
  )
}
export default Banner
