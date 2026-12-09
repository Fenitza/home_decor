import { useState } from 'react'
import './App.css'
import Layout from './components/Layout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Layout>
        <h1>Welcome to Home Decor Store</h1>
      </Layout>
    </>
  )
}

export default App
