import Navbar from '../../../components/Header/Navbar'
import Copyright from '../../../components/Footer/Copyright'

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-gray-800">About Us</h1>
        <p className="text-gray-600 mt-2">Welcome to Halloween Store About page.</p>
        <p>My favorite color is <s>blue</s> <ins>red</ins>.</p>

      </main>
      <Copyright />
    </div>
  )
}

export default About
