import Navbar from '../../../components/Header/Navbar'
import Copyright from '../../../components/Footer/Copyright'

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-3xl font-bold text-green-900">Contact Us</h1>
        <p className="text-gray-600 mt-2">Get in touch with us anytime.</p>
        <div className="mt-6 p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <p className="text-green-700 text-2xl font-bold  ">We're Here to Hear From You</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">At Health Vanta, we believe a trustworthy experience begins with open communication. Whether you have a question about our website, need help understanding how our platform works, want to share feedback, or simply wish to reach out, we welcome your message.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">We appreciate every visitor who takes the time to connect with us. Your questions, feedback, and suggestions help us understand what people are looking for and how we can make Health Vanta a more helpful and accessible wellness discovery platform.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">How We Can Help</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify "><b>General Inquiries</b> — Have a question about Health Vanta, our mission, or the information available on our website? Feel free to contact us.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify "><b>Website & Affiliate Link Assistance</b> — If you experience an issue with a product link or need clarification about how our affiliate links work, let us know and we'll do our best to guide you.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify "><b>Feedback & Suggestions</b> — We value honest feedback. If there's something you believe we could improve, or an idea that could make your experience better, we'd be happy to hear from you.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify "><b>Business & Collaboration Inquiries</b> — For partnership opportunities, professional inquiries, or relevant collaborations, you're welcome to contact our team.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">Our Approach to Communication</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">We aim to communicate with respect, clarity, and honesty. While Health Vanta is a wellness product discovery platform and not a medical service, we are happy to assist with website-related questions and general inquiries whenever possible.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">For questions about a specific product's ingredients, usage, safety, orders, shipping, refunds, or medical suitability, please contact the relevant product manufacturer or seller directly, as they are best positioned to provide accurate product-specific information.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">Get in Touch</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">We welcome your message and appreciate your interest in Health Vanta.</p>
          <p className="text-gray-700 leading-relaxed mt-3 "><b>Email:</b> healthvanta.01@gmail.com</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify mb-5 ">We look forward to hearing from you.</p>
        </div>
      </main>
      <Copyright />
    </div>
  )
}

export default Contact
