// import { Fragment, Suspense, useState } from 'react'
// import { lazy } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import { BrowserRouter,Routes ,Route, useNavigate} from 'react-router-dom'
// const Dashboard = lazy(() => import('./Components/Dashboard'));
// const Landing = lazy(() => import('./Components/Landing'));


// function App() {
//   return (
//     <Fragment>
//       <BrowserRouter>
//         <Appbar /> {/* Add Appbar here for always-visible navigation */}
//         <Routes>
//           <Route path="/dashboard" element={<Suspense fallback="loading ....."><Dashboard /></Suspense>} />
//           <Route path="/" element={<Suspense fallback="loading ....."><Landing /></Suspense>} />
//         </Routes>
//       </BrowserRouter>
//     </Fragment>
//   );
// }

 
// function Appbar(){
//    const navigate=useNavigate();
//   return (
//     <div>
//       <button style={{color:"white"}} onClick={()=>{
//          navigate("/")
//       }}>Landing</button>

//     <button style={{color:"white"}} onClick={()=>{
//       navigate("/dashboard")
//     }}>Dashboard</button>
//     </div>
//   )

// }

// export default App





import { useContext, useState } from "react";
import { CountContext } from "./context";

function App() {
  const [count, setCount] = useState(0);

  return (
    <CountContext.Provider value={count}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: '20px' }}>
        <Count setCount={setCount} />
        <Button setCount={setCount} />
      </div>
    </CountContext.Provider>
  );
}

function Count() {
  return (
    <div>
      <CountRender />
    </div>
  );
}

function CountRender() {
  const count = useContext(CountContext);
  return (
    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
      {count}
    </div>
  );
}

function Button({ setCount }) {
  const count = useContext(CountContext);

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default App;