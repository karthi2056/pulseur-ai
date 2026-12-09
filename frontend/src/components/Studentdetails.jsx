import React from 'react'

const Studentdetails = ({Name, email, age, course}) => {
  return (
    <div>
      <p>Name:{Name}</p>
      <p>Email:{email}</p>
      <p>Age:{age}</p>
      <p>Course:{course}</p>
    </div>
  )
}

export default Studentdetails