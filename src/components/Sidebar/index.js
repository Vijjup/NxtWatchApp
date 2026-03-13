import {Link} from 'react-router-dom'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  SidebarContainer,
  SidebarTabItemsContainer,
  SidebarTabButtonContainer,
  SidebarIconText,
  SidebarHomeIcon,
  SidebarTrendingIcon,
  SidebarGamingIcon,
  SidebarSavedVideosIcon,
  SidebarFooterContainer,
  SidebarContactUsTitle,
  SidebarFooterLogosContainer,
  SidebarFacebookImage,
  SidebarTwitterImage,
  SidebarLinkedinImage,
  SidebarFooterDescription,
} from './styledSidebar'

const tabsList = [
  {
    id: 'home',
    displayText: 'Home',
    icon: SidebarHomeIcon,
    path: '/',
  },
  {
    id: 'trending',
    displayText: 'Trending',
    icon: SidebarTrendingIcon,
    path: '/trending',
  },
  {
    id: 'gaming',
    displayText: 'Gaming',
    icon: SidebarGamingIcon,
    path: '/gaming',
  },
  {
    id: 'savedVideos',
    displayText: 'Saved Videos',
    icon: SidebarSavedVideosIcon,
    path: '/saved-videos',
  },
]

const Sidebar = () => (
  <NxtWatchAppContext.Consumer>
    {value => {
      const {activeTabId, changeTabId, isDarkTheme} = value

      const onClickedTab = id => {
        changeTabId(id)
      }

      return (
        <SidebarContainer isDarkTheme={isDarkTheme}>
          <SidebarTabItemsContainer>
            {tabsList.map(eachTab => {
              const IconComponent = eachTab.icon
              const isTabActive = activeTabId === eachTab.id

              return (
                <Link
                  to={eachTab.path}
                  key={eachTab.id}
                  style={{textDecoration: 'none'}}
                >
                  <SidebarTabButtonContainer
                    onClick={() => onClickedTab(eachTab.id)}
                    isTabActive={isTabActive}
                    isDarkTheme={isDarkTheme}
                  >
                    <IconComponent
                      isTabActive={isTabActive}
                      isDarkTheme={isDarkTheme}
                    />
                    <SidebarIconText
                      isTabActive={isTabActive}
                      isDarkTheme={isDarkTheme}
                    >
                      {eachTab.displayText}
                    </SidebarIconText>
                  </SidebarTabButtonContainer>
                </Link>
              )
            })}
          </SidebarTabItemsContainer>

          <SidebarFooterContainer>
            <SidebarContactUsTitle isDarkTheme={isDarkTheme}>
              CONTACT US
            </SidebarContactUsTitle>

            <SidebarFooterLogosContainer>
              <SidebarFacebookImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SidebarTwitterImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SidebarLinkedinImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </SidebarFooterLogosContainer>

            <SidebarFooterDescription isDarkTheme={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </SidebarFooterDescription>
          </SidebarFooterContainer>
        </SidebarContainer>
      )
    }}
  </NxtWatchAppContext.Consumer>
)

export default Sidebar
