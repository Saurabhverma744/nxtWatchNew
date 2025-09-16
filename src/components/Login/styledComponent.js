import styled from 'styled-components'

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  justify-content: center;
  background-color: ${props => (props.isDark ? '#f9f9f9' : ' #181818')};
`

export const LoginContainer = styled.div`
  background-color: ${props => (props.isDark ? '#f9f9f9' : ' #0f0f0f')};
  box-shadow: 1px 1px 10px grey;
  width: 30%;
  padding: 20px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-self: flex-start;
  width: 100%;
  margin-bottom: 30px;
`

export const Image = styled.img`
  height: 35px;
  margin-bottom: 30px;
  margin-top: 20px;

  @media screen and (max-width: 768px) {
    height: 25px;
  }
`

export const Label = styled.label`
  font-weight: bold;
  color: ${props => (!props.isDark ? '#fff' : '#000')};
  font-size: 14px;
  opacity: 0.7;
`
export const Input = styled.input`
  font-weight: bold;
  outline: none;
  border: none;
  padding: 12px;
  margin-top: 4px;
  border-radius: 4px;
  border: 1.5px solid;
  color: ${props => (!props.isDark ? '#fff' : '#000')};
  background-color: transparent;
  opacity: 0.5;
  margin-bottom: 20px;
`
export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 5px;
`

export const Checkbox = styled.input`
  font-weight: bold;
  height: 18px;
  width: 18px;
  margin-right: 4px;
`

export const Button = styled.button`
  padding: 10px;
  border-radius: 10px;
  font-weight: bold;
  background-color: #3b82f6;
  border: none;
  margin-top: 30px;
  color: #ffffff;
`
export const Error = styled.p`
  color: red;
  font-weight: 400;
  margin-top: 4px;
  font-size: 12px;
`
