
import { useState } from 'react'
import './App.css'

function App() {
  const [cards,setCards]=useState([{
    banner:"https://logos-world.net/wp-content/uploads/2021/10/Python-Emblem.png",
    title:"python",
    Dis:"lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quibusdam ipsum eos impedit possimus illo expedita, nulla dolores rem, recusandae deleniti at pariatur omnis tenetur, vel est cum maxime maiores"
      
  },
  {
    banner:"https://static.vecteezy.com/system/resources/previews/022/100/214/original/java-logo-transparent-free-png.png",
    title:"JAVA",
    Dis:"lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quibusdam ipsum eos impedit possimus illo expedita, nulla dolores rem, recusandae deleniti at pariatur omnis tenetur, vel est cum maxime maiores"
  },
  {

    banner:"https://tse4.mm.bing.net/th/id/OIP.hPrGLGfH1B2IhfBBnMkAJAHaEc?pid=Api&P=0&h=180",
    title:"css",
    Dis:"lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quibusdam ipsum eos impedit possimus illo expedita, nulla dolores rem, recusandae deleniti at pariatur omnis tenetur, vel est cum maxime maiores"
  },
  {
    banner:"https://tse2.mm.bing.net/th/id/OIP.EntHChgUyirgbZ9A3zTxkAHaFj?pid=Api&P=0&h=180",
    title:"react",
    Dis:"lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quibusdam ipsum eos impedit possimus illo expedita, nulla dolores rem, recusandae deleniti at pariatur omnis tenetur, vel est cum maxime maiores"
  }]
)
  return (
    <>
    <div className='contaienr'>{
      cards.map((val)=>{
        return(
        
        <div className='card'>
        <img src={val.banner} alt="" />
        <h2>{val.title}</h2>
        <p>{val.Dis}</p>
      </div>
        )
        
      })
    }
      
    </div>
 
    </>
  )
}

export default App
