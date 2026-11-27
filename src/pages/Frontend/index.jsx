import Home from "./Home/Home"
import About from "./About/About"
import Contact from "./Contact/Contact"
import Add from "./Add/Add"
import { Route, Routes } from "react-router-dom"

const Frontend = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="add" element={<Add />} />
      </Routes>
    </>
  )
}

export default Frontend
