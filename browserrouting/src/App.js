import logo from './logo.svg';
import './App.css';
import {Route,Routes} from 'react-router-dom';
// import Home from './pages/Home';
// import College from './pages/College';
// import Contact from './pages/Contact';
// import About from './pages/About';
import NavBar from './pages/NavBar';
// import Details from './pages/Details';
// import Department from './pages/Department';
// import Student from './pages/Student';
// import Login from './pages/login';
import React, { Suspense } from 'react';

// Lazy load
let Home=React.lazy(()=>import("./pages/Home"));
let About=React.lazy(()=>import("./pages/About"));
let Contact=React.lazy(()=>import("./pages/Contact"));
let College=React.lazy(()=>import("./pages/College"));
let Login=React.lazy(()=>import("./pages/login"));
let Details=React.lazy(()=>import("./pages/Details"));
let Student=React.lazy(()=>import("./pages/Student"));
let Department=React.lazy(()=>import("./pages/Department"));

function App() {
  return (
    <div className="App">
      <h1>This is my App component</h1>
      <NavBar/>
      <Suspense fallback={<div>Please wait page is loading..</div>}>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/college' element={<College/>}/>
        <Route path='details' element={<Details/>}/>
        <Route path='department' element={<Department/>}/>
        <Route path='student' element={<Student/>}>
        </Route>
      </Routes>
      </Suspense>

    </div>
  );
}

export default App;
