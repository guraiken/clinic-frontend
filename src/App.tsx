import axios from 'axios'
import { useState, type SyntheticEvent } from 'react'

function App() {
  const [email, setEmail] = useState("")
  const [nome, setNome] = useState("")
  const [senha, setSenha] = useState("")
  const [datalogin, setDatalogin] = useState(null)
  const [cadastro, setCadastro] = useState(false)

  function limparInputs() {
    setEmail("")
    setNome("")
    setSenha("")
  }

  const logar = async() => {
    try {
       const response = await axios.post("http://localhost:3000/login", {
        email,
        senha
      })
      if(response?.data) {
        setDatalogin(response.data)
        limparInputs()
      }
    } catch (error) { 
      console.log(error)
      alert("Erro ao fazer o login, verifique suas credenciais")
    }
  }

  const cadastrar = async() => {
    try {
      const response = await axios.post("http://localhost:3000/cadastro", {
        email,
        nome, 
        senha
      })
      if(response?.data) {
        alert("Usuário cadastrado com sucesso")
        setCadastro(false)
        limparInputs()
      }
    } catch (error) {
      console.log(error)
      alert("Erro ao fazer o cadastro, credenciais invalidas")      
    }
  }
  if(cadastro) {
    return (
      <div className='flex w-full flex-col justify-center items-center pt-5 h-screen bg-gray-800'>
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
          <button className='bg-gray-500 px-5 py-2 rounded-xl text-white mt-4 cursor-pointer hover:bg-gray-600' onClick={cadastrar}>Cadastrar</button>
          <p className='text-white pt-3'>Já possui login? <a className='cursor-pointer underline text-blue-200' onClick={() => setCadastro(!cadastro)}>Entre</a></p>
      </div>
    )
  }

  return (
    <>
      {datalogin !== null ? (
        <div className='flex flex-col w-full items-center pt-10 h-screen bg-gray-800 '>
          <h1 className='text-2xl font-bold text-white'>Seja bem vindo fulaninho!</h1>
          <button className='bg-red-500 text-white mt-4 px-4 py-2 rounded-xl cursor-pointer hover:bg-red-600' onClick={()=> setDatalogin(null)}>Sair</button>
        </div>
      ) : (

        <div className='flex w-full flex-col justify-center items-center pt-5 h-screen bg-gray-800'>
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
          <p className='text-white pt-3'>Não possui login? <a className='cursor-pointer underline text-blue-200' onClick={() => setCadastro(!cadastro)}>Cadastre-se</a></p>
      </div>
)
  }  
    </>
  )
  
}

export default App
