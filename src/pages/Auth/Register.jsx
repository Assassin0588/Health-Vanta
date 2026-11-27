import { Input, message } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialValues = { fullName: "", email: "", password: "", confirmPassword: "" }
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const Register = () => {
    const [state, setState] = useState(initialValues)
    const navigate = useNavigate()

    const handleChange = (e) => { setState({ ...state, [e.target.name]: e.target.value }) }

    const handleSubmit = (e) => {
        e.preventDefault()
        let { fullName, email, password, confirmPassword } = state
        fullName = fullName.trim()
        if (fullName.length < 3) { return message.error("Full name must be at least 3 characters") }
        if (!emailRegex.test(email)) { return message.error("Enter the correct Email") }
        if (password.length < 6) { return message.error("Password must be at least 6 characters") }
        if (password !== confirmPassword) { return message.error("Passwords do not match") }

        let user = { fullName, email, password }
        user.id = Math.random().toString(36).slice(2)
        user.createdAt = new Date().getTime()
        // ==================localStorage============
        const users = JSON.parse(localStorage.getItem("users")) || []
        users.push(user)
        localStorage.setItem("users", JSON.stringify(users))
        message.success("Account created successfully")
        // Navigate to login after registration
        navigate("/auth/login")
    }

    return (
        <main className="min-h-screen from-blue-50 to-indigo-100 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
                    <p className="text-gray-500 text-sm mt-1">Sign up to get started today</p>
                </div>

                {/* Form */}
                <form className="space-y-5">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <Input name='fullName' size="large" placeholder="Your Full Name" className="rounded-lg" onChange={handleChange} />
                    </div>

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
                        <Input.Password name='password' size="large" placeholder="Create a strong password" className="rounded-lg" onChange={(e) => setState({ ...state, password: e.target.value })} />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Confirm Password
                        </label>
                        <Input.Password name='confirmPassword' size="large" placeholder="Re-enter your password" className="rounded-lg" onChange={(e) => setState({ ...state, confirmPassword: e.target.value })} />
                    </div>

                    {/* Submit Button */}
                    <button type="submit" onClick={handleSubmit} className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 text-base mt-2">
                        Create Account
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <hr className="flex-1 border-gray-200" />
                    <span className="px-3 text-sm text-gray-400">or</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to='/auth/login' className="text-indigo-600 font-medium hover:underline cursor-pointer">
                        Sign in
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Register
