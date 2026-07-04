import { Route, Routes } from "react-router"
import Home from "./page/home"
import Create from "./page/Create"
import UpdateForm from "./page/update"

const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/create-product" element={<Create/>}/>
      <Route path="/update-product/:id" element={<UpdateForm/>}/>


    </Routes>
    </>
  )
}

export default App