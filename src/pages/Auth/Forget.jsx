import { Input, message } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const initialValues = { email: "" }
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const Forget = () => {
  const [state, setState] = useState(initialValues)

  const handleChange = (e) => { setState({ ...state, [e.target.name]: e.target.value }) }

  const handleSubmit = (e) => {
    e.preventDefault()
    let { email } = state
    if (!emailRegex.test(email)) { return message.error("Enter the correct Email") }

    let users = JSON.parse(localStorage.getItem("users")) || []
    const user = users.find(u => u.email === email)

    if (user) {
      message.success("Email found! Reset instructions sent.")
    } else {
      message.error("Email not found")
    }
  }

  return (
    <main className="min-h-screen from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Forgot Password</h1>
          <p className="text-gray-500 text-sm mt-1">Enter your email to recover your account</p>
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

          {/* Submit Button */}
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 text-base mt-2 cursor-pointer"
          >
            Submit
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-1 border-gray-200" />
          <span className="px-3 text-sm text-gray-400">or</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        <p className='text-center text-sm text-gray-500'>
          Remember your password?{" "}
          <Link to="/auth/login" className='text-indigo-600 font-medium hover:underline cursor-pointer'>
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Forget
