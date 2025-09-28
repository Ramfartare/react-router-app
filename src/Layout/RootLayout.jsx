import { Outlet } from "react-router-dom"
import Header from "../Pages/Header/Header"
import Footer from "../Pages/Footer/Footer"
function RootLayout() {
  return (
    <div>
      <>
       <Header/>
        {/* Other layout components can go here */}
        <Outlet/>
       <Footer/>
      </>
    </div>
  )
}

export default RootLayout