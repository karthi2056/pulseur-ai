import { useForm } from "react-hook-form";
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod";
import {studentSchema} from "../lib/studentSchema"

const StudentForm = ({addOn}) => {
    const {register,handleSubmit,reset,formState:{errors}} = useForm({resolver: zodResolver(studentSchema)});

    const submit = (data) => {
        addOn(data);
        reset();
    }

  return (
    <div>
        <form onSubmit={handleSubmit(submit)}>
            <input {...register("Name")} placeholder="Enter the Name"/>
            <p>{errors.Name?.message}</p>

            <input {...register("email")} placeholder="Enter the email"/>
            <p>{errors.email?.message}</p>

            <input type="number" {...register("age", {valueAsNumber: true})} placeholder="Enter the age"/>
            <p>{errors.age?.message}</p>

            <select {...register("course")}>
                <option value="">Select Course</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MEC">MEC</option>
                <option value="EEE">EEE</option>
            </select>

            <p>{errors.course?.message}</p>

            <button type="submit">add Student</button>
        </form>
    </div>
  )
}

export default StudentForm