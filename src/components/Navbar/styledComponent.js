import styled from 'styled-components'

export const NavbarContainer = styled.div`
  padding: 8px;
  display: flex;
  justify-content: space-between;
  padding-right: 50px;
  align-items: center;
  background-color: ${props => (!props.isDark ? '#181818' : '#ffffff')};
  width: 100%;
  @media screen and (max-width: 576px) {
    padding-right: 10px;
  }
`

export const Image = styled.img`
  height: 35px;
  margin-bottom: 30px;
  margin-top: 20px;
  padding-left: 20px;
  @media screen and (max-width: 768px) {
    height: 25px;
  }
`
export const ProfileContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 210px;
`
export const DayNightBtn = styled.button`
  background-color: transparent;
  border: none;
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};
`
export const ProfileImg = styled.img`
  height: 35px;
  margin-left: 20px;
  @media screen and (max-width: 576px) {
    height: 25px;
    display: none;
  }
`
export const LogoutBtn = styled.button`
  padding: 10px 20px 10px 20px;
  border-radius: 10px;
  margin-left: 25px;
  font-weight: bold;
  color: ${props => (props.isDark ? '#3b82f6' : '#ffffff')};
  background-color: transparent;
  border: 2px solid ${props => (props.isDark ? '#3b82f6' : '#ffffff')};
  @media screen and (max-width: 576px) {
    height: 25px;
    display: none;
  }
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
