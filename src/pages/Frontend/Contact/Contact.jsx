import Navbar from '../../../components/Header/Navbar'
import Copyright from '../../../components/Footer/Copyright'

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-green-900">Contact Us</h1>
        <p className="text-gray-600 mt-2">Get in touch with us anytime.</p>
      </main>
      <Copyright />
    </div>
  )
}

export default Contact
