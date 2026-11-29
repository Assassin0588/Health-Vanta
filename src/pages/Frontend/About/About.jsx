import Navbar from '../../../components/Header/Navbar'
import Copyright from '../../../components/Footer/Copyright'

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-green-900">About Us</h1>
        <p className="text-gray-600 mt-2">Welcome to Health Vanta — your trusted health & wellness store.</p>
        <div className="mt-6 p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <p className="text-gray-700 leading-relaxed">We are dedicated to providing the highest quality health products to our customers across Pakistan. Our mission is to make wellness accessible, affordable, and reliable for everyone.</p>
        </div>
      </main>
      <Copyright />
    </div>
  )
}

export default About
