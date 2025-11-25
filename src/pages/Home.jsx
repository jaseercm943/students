import React from 'react'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <div>
      <div className='d-flex justify-content-center mt-5'>
           <img src="https://www.shutterstock.com/shutterstock/videos/1106721889/thumb/9.jpg?ip=x480" width={'800px'} alt="" />
      </div>
      
       

     <div className='d-flex justify-content-center mt-5'>
        <button className='btn btn-success'><Link className='text-decoration-none text-white fw-bolder fs-5' to={'/login'}>Log in to Explore more</Link></button>
     </div>

    </div>

   
  )
}

export default Home