import React, { useState } from "react";
import { Link } from "react-router-dom";
import { loginStudent } from "../services/StudentApi";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginStudent({
                email,
                password
            });

            alert(response.message);

            console.log(response.student);

        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6">
            <h2 className="text-2xl font-bold mb-5">
                Student Login
            </h2>

            <form onSubmit={handleLogin}>
                <div className="mb-4">
                    <label>Email</label>
                    <input
                        type="email"
                        className="border p-2 w-full mt-1"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-4">
                    <label>Password</label>
                    <input
                        type="password"
                        className="border p-2 w-full mt-1"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="border px-4 py-2"
                >
                    Login
                </button>
                <Link
                    to="/register"
                    className="border px-4 py-2 ml-3 inline-block"
                >
                    Register
                </Link>
            </form>
        </div>
    );
}

export default Login;