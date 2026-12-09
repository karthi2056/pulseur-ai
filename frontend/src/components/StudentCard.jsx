import React from 'react'

const StudentCard = (props) => {
  return (
    <div>
      <h2 className='text-lg font-bold'>Name: {props.Name}</h2>
      <p className='mt-4 text-2xl text-blue-500'>Roll No: {props.RollNo}</p>
      <p className='text-lg'>Course: {props.Course}</p>
    </div>
  )
}

export default StudentCard