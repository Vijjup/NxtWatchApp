import Header from '../Header'
import Sidebar from '../Sidebar'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  NotFoundContainer,
  NotFoundSidebarBodyContainer,
  NotFoundBodyContainer,
  NotFoundImage,
  NotFoundHeading,
  NotFoundDescription,
} from './styledComponent'

const NotFound = () => (
  <NxtWatchAppContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      return (
        <NotFoundContainer data-testid="notFound">
          <Header />
          <NotFoundSidebarBodyContainer>
            <Sidebar />
            <NotFoundBodyContainer isDarkTheme={isDarkTheme}>
              <NotFoundImage
                src={
                  isDarkTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                }
                alt="not found"
              />
              <NotFoundHeading isDarkTheme={isDarkTheme}>
                Page Not Found
              </NotFoundHeading>
              <NotFoundDescription isDarkTheme={isDarkTheme}>
                We are sorry, the page you requested could not be found.
              </NotFoundDescription>
            </NotFoundBodyContainer>
          </NotFoundSidebarBodyContainer>
        </NotFoundContainer>
      )
    }}
  </NxtWatchAppContext.Consumer>
)

export default NotFound
