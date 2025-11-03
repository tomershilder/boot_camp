import HomePage from "./components/HomePage"
import Navbar from "./components/Navbar.tsx"




function App(){
  return (<div className='main-container'>
    <Navbar/>
    <section id='homepage'>
      <HomePage/>
    </section>
    <section id="about"></section>
    <section id= "portfolio"></section>
    <section id= "reviews"></section>
    <section id= "contact-us"></section>
    </div>
  )
}
export default App