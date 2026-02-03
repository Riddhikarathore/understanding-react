import React from 'react'
import navbar from './components/navbar'
import cards from './components/cards'

const App = () => {
  return (
    //lecture number 1
    // if we dont wanna make 2 div then we use fragments <> </> this are the empty tags
    // <div>
    //   <h1>hello</h1>
    //   <h2>riddhika</h2>
    // </div>
<div>

   {navbar()}
   {cards()}
   {cards()}
   {cards()}
   {cards()}
   {cards()}

   

    </div>
  )
}

export default App

