import Popup from 'reactjs-popup'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiLogOut} from 'react-icons/fi'
import {
  LogoutBtn,
  LogoutContainer,
  PopupTextContainer,
  PopupText,
  PopupBtnContainer,
  PopupBtn1,
  PopupBtn2,
  IconBtn,
} from './styledComponent'
import ReactContext from '../../context/ReactContext'

const PopupDesign = props => (
  <ReactContext.Consumer>
    {value => {
      const {isDark} = value
      const {history} = props
      const onConfirmLogout = close => {
        Cookies.remove('jwt_token')
        history.replace('/login')
        close()
      }
      return (
        <LogoutContainer>
          <Popup
            modal
            trigger={
              <div>
                <LogoutBtn type="button" isDark={isDark}>
                  Logout
                </LogoutBtn>
                <IconBtn type="button">
                  <FiLogOut size={30} color={!isDark ? '#fff' : '#000'} />
                </IconBtn>
              </div>
            }
          >
            {close => (
              <PopupTextContainer isDark={isDark}>
                <PopupText>Are you sure, you want to logout</PopupText>
                <PopupBtnContainer>
                  <PopupBtn1 type="button" onClick={close}>
                    Cancel
                  </PopupBtn1>
                  <PopupBtn2
                    type="button"
                    onClick={() => onConfirmLogout(close)}
                  >
                    Confirm
                  </PopupBtn2>
                </PopupBtnContainer>
              </PopupTextContainer>
            )}
          </Popup>
        </LogoutContainer>
      )
    }}
  </ReactContext.Consumer>
)
export default withRouter(PopupDesign)
