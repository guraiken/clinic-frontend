import { useEffect, useState} from 'react'
import { Login } from './components/Login'
import { Home } from './components/Home'
import { Registrar } from './components/Registrar'

function App() {
  const [datalogin, setDatalogin] = useState<any>(null)
  const [registrar, setRegistrar] = useState(false)

  useEffect(() => {
        const accessToken = localStorage.getItem("tokenAcesso")
        const refreshToken = localStorage.getItem("tokenRefresh")
        const hasTokens = accessToken && refreshToken 
    
        if(hasTokens){
          setDatalogin({
            accessToken,
            refreshToken
          })
        }
    }, [])

  return (
    <>
      {datalogin !== null ? <Home setDataLogin={setDatalogin}/> : registrar ? 
        <Registrar setRegistrar={setRegistrar}/>
        :
        <Login 
        setDataLogin={setDatalogin} 
        setRegistrar={setRegistrar}
        />
      }  
    </>
  )
  
}

export default App
