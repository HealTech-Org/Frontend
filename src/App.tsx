import './App.css'
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";

function App() {

  return (
    <>
      <BrowserRouter>
       <Routes>
         <Route path="/" element={<Login />} />
         <Route path="/signup" element={<Signup />} />
       </Routes>
     </BrowserRouter>
    </>
  )
}

export default App


// import { Routes, Route, BrowserRouter } from "react-router-dom";
// import Login from "./components/auth/Login";
// import Signup from "./components/auth/Signup";


// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }