import React, { useState } from "react";
import { registerStudent } from "../services/StudentApi";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerStudent(form);
            alert(response.message);

            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });

        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6">
            <h2 className="text-2xl font-bold mb-5">
                Student Registration
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="border p-2 w-full mt-1"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="border p-2 w-full mt-1"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Department</label>
                    <input
                        type="text"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        className="border p-2 w-full mt-1"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        className="border p-2 w-full mt-1"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="border p-2 w-full mt-1"
                        minLength="8"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="border px-4 py-2"
                >
                    Register
                </button>
            </form>
        </div>
    );
}

export default Register;