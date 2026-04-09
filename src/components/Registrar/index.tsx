import axios from "axios"
import { useState } from "react"

type Props= {
  setRegistrar: (registro: any) => void,
}

export const Registrar = ({setRegistrar}: Props) => {
  const [email, setEmail] = useState("")
  const [nome, setNome] = useState("")
  const [senha, setSenha] = useState("")

  const registrar = async() => {
    try {
      const response = await axios.post("http://localhost:3000/cadastro", {
        email,
        nome, 
        senha
      })
      if(response?.data) {
        alert("Usuário cadastrado com sucesso")
        setRegistrar(false)
        limparInputs()
      }
    } catch (error) {
      console.log(error)
      alert("Erro ao fazer o cadastro, credenciais invalidas")      
    }
  }

  function limparInputs() {
    setEmail("")
    setNome("")
    setSenha("")
  }

  return (
    <div className='flex w-full flex-col justify-center items-center h-screen bg-gray-800'>
        <form action="" className='flex flex-col items-center gap-2 w-full text-white'>
          <label htmlFor="">Email</label>
          <input type="email" name='email' className='bg-gray-500'
          value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="">Nome</label>
          <input type="email" name='email' className='bg-gray-500'
          value={nome} onChange={(e) => setNome(e.target.value)}
          />
          <label htmlFor="">Senha</label>
          <input type="password" name='senha' className='bg-gray-500'
          value={senha} onChange={(e) => setSenha(e.target.value)}
          />
        </form>
          <button className='bg-gray-500 px-5 py-2 rounded-xl text-white mt-4 cursor-pointer hover:bg-gray-600' onClick={registrar}>Cadastrar</button>
          <p className='text-white pt-3'>Já possui login? <a className='cursor-pointer underline text-blue-200' onClick={() => setRegistrar(false)}>Entre</a></p>
      </div>
  )
}
