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
          <p className="text-green-700 text-2xl font-bold  ">A Better Approach to Everyday Wellness</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify ">At Health Vanta, we believe that taking care of your well-being should feel informed, simple, and personal—not overwhelming.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >The wellness industry is filled with countless products, promises, and opinions. Finding something that genuinely fits your needs can sometimes feel confusing. That’s why we believe people deserve a more thoughtful approach to discovering wellness products—one built around transparency, careful selection, and access to information rather than unrealistic expectations.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >Health Vanta was created with a simple purpose: to help people explore wellness products with greater confidence and make more informed decisions about the options available to them.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">Wellness Without the Hype</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >We understand that trust cannot be built through bold claims or persuasive words alone. It comes from honesty, realistic expectations, and respecting the decisions people make for themselves.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >That is why Health Vanta values responsible communication. We believe wellness products should be approached with realistic expectations, and that individual needs, lifestyles, and circumstances are different. We encourage our visitors to take their time, review product information carefully, and make choices that align with their own needs.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">Our Commitment to Transparency</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >Some products featured on Health Vanta may be available through third-party websites. In certain cases, we may earn a commission if you choose to purchase through our links, at no additional cost to you.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >This affiliate relationship helps support our platform and allows us to continue introducing visitors to wellness products and resources. However, your trust matters more to us than a purchase. We want you to feel comfortable exploring our website, understanding how it works, and making your own decisions without pressure.Our vision is to build a wellness-focused platform where transparency, thoughtful product discovery, and customer confidence always come first. We know trust is earned over time. Every interaction is an opportunity to be clear, honest, and respectful of the people who visit Health Vanta.</p>
          <p className="text-green-700 text-2xl font-bold mt-4 ">Our Vision</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >Our vision is to build a wellness-focused platform where transparency, thoughtful product discovery, and customer confidence always come first. We know trust is earned over time. Every interaction is an opportunity to be clear, honest, and respectful of the people who visit Health Vanta.</p>
          <p className="text-gray-700 leading-relaxed mt-3 text-justify" >Whether you're simply exploring wellness options or looking for products to learn more about, we're glad you're here.</p>
          <p className="text-green-700 text-3xl text-center font-bold mt-7 ">Health Vanta — Discover Wellness. Choose With Confidence.</p>
        </div>
      </main>
      <Copyright />
    </div>
  )
}

export default About
