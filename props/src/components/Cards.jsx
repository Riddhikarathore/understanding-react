import React from 'react'

const Cards = (props) => {
    console.log(props)
  return (
      <div className='cards'>
        <img src={props.image} alt="image" />
        <h1>{props.user}</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur, suscipit laborum officiis similique beatae accusamus distinctio, molestiae nobis rem ad quae delectus! Vero recusandae repudiandae, ratione a ipsa repellat ab?</p>
    <button>check profile</button>
      </div>
    
  )
}

export default Cards
  