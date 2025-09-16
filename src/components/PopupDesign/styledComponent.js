import styled from 'styled-components'

export const LogoutBtn = styled.button`
  padding: 10px 20px 10px 20px;
  border-radius: 10px;
  font-weight: bold;
  color: ${props => (props.isDark ? '#3b82f6' : '#ffffff')};
  background-color: transparent;
  border: 2px solid ${props => (props.isDark ? '#3b82f6' : '#ffffff')};
  @media screen and (max-width: 576px) {
    height: 25px;
    display: none;
  }
`
export const LogoutContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-left: 25px;
`
export const PopupTextContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 200px;
  width: 400px;
  border-radius: 19px;
  background-color: ${props => (props.isDark ? '#fff' : '#000')};
  color: ${props => (!props.isDark ? '#fff' : '#000')};
`
export const PopupText = styled.p`
  font-weight: 400;
  font-size: 18px;
`

export const PopupBtnContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 50%;
  margin-top: 30px;
`
export const PopupBtn1 = styled.button`
  border: 2px solid grey;
  background-color: transparent;
  color: grey;
  padding: 15px;
  font-weight: bold;
  border-radius: 8px;
`
export const PopupBtn2 = styled.button`
  border: none;
  background-color: blue;
  font-weight: bold;
  color: #fff;
  padding: 15px;
  border-radius: 8px;
`
export const IconBtn = styled.button`
  border: none;
  background-color: transparent;
  margin-left: 10px;
  @media screen and (min-width: 576px) {
    height: 25px;
    display: none;
  }
`
