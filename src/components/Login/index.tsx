import axios from "axios"
import { useState } from "react"

type Props = {
    setDataLogin: (data: any) => void;
    setRegistrar: (registrar: boolean) => void;
}

export const Login = ({setDataLogin, setRegistrar}: Props) => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    

    function limparInputs() {
    setEmail("")
    setSenha("")
    }


    const logar = async() => {
    try {
       const response = await axios.post("http://localhost:3000/login", {
        email,
        senha
      })
      if(response?.data) {
        setDataLogin(response.data)
        localStorage.setItem("tokenAcesso", response.data.accessToken)
        localStorage.setItem("tokenRefresh", response.data.refreshToken)
        limparInputs()
      }
    } catch (error) { 
      console.log(error)
      alert("Erro ao fazer o login, verifique suas credenciais")
    }
  }

  return (
    <div className='flex w-full flex-col justify-center items-center h-screen bg-gray-800'>
        <form action="" className='flex flex-col items-center gap-2 w-full text-white'>
            <label htmlFor="">Email</label>
            <input type="email" name='email' className='bg-gray-500'
            value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="">Senha</label>
            <input type="password" name='senha' className='bg-gray-500'
            value={senha} onChange={(e) => setSenha(e.target.value)}
            />
        </form>
        <button className='bg-gray-500 px-5 py-2 rounded-xl text-white mt-4 cursor-pointer hover:bg-gray-600' onClick={logar}>Login</button>
        <p className='text-white pt-3'>Não possui login? <a className='cursor-pointer underline text-blue-200' onClick={() => setRegistrar(true)}>Cadastre-se</a></p>
    </div>
  )
}
