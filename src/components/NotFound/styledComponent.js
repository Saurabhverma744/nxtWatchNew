import styled from 'styled-components'

export const NoSearchContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  background-color: ${props => (!props.isDark ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};
`
export const NoSearchImage = styled.img`
  width: 300px;
  margin-bottom: 30px;
`
export const NoSearchText = styled.h1`
  font-weight: bold;
  font-size: 32px;
  margin-bottom: 10px;
`
export const NoneSearchText = styled.p`
  font-weight: 400;
  font-size: 18px;
  margin-top: 12px;
`
export const NotFoundContainer = styled.div`
  display: flex;
  width: 100vw;
`
