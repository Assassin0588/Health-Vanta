import { Input, message } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialValues = { email: "", password: "" }
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const Login = () => {
    const [state, setState] = useState(initialValues)
    const navigate = useNavigate()

    const handleChange = (e) => { setState({ ...state, [e.target.name]: e.target.value }) }

    const handleSubmit = (e) => {
        e.preventDefault()
        let { email, password } = state
        if (!emailRegex.test(email)) { return message.error("Enter the correct Email") }
        if (password.length < 6) { return message.error("Password must be at least 6 characters") }

        let users = JSON.parse(localStorage.getItem("users")) || []
        const user = users.find(u => u.email === email && u.password === password)

        if (user) {
            message.success("Login successfully")
            localStorage.setItem("login user", JSON.stringify(user))
            // After successful login -> navigate to Frontend Home!
            navigate("/home")
        } else {
            message.error("Login failed. Invalid email or password")
        }
    }

    return (
        <main className="min-h-screen from-blue-50 to-indigo-100 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Login</h1>
                    <p className="text-gray-500 text-sm mt-1">Sign in to get started today</p>
                </div>

                {/* Form */}
                <form className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <Input name='email' size="large" placeholder="Enter Your Email" className="rounded-lg" onChange={handleChange} />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <Input.Password name='password' size="large" placeholder="Enter Your Password" className="rounded-lg" onChange={(e) => setState({ ...state, password: e.target.value })} />
                    </div>

                    <div className="text-right">
                        <Link className='text-sm text-indigo-600 hover:underline cursor-pointer' to="/auth/forget">
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 text-base mt-2 cursor-pointer"
                    >
                        Sign in
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <hr className="flex-1 border-gray-200" />
                    <span className="px-3 text-sm text-gray-400">or</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                {/* Register Link */}
                <p className="text-center text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/auth/register" className="text-indigo-600 font-medium hover:underline cursor-pointer">
                        Register
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Login
