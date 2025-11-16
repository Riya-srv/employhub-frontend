import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import JobListing from './pages/JobListing'
import JobDetails from './pages/JobDetails';
import PostAJob from './pages/PostAJob';
import {Routes, Route} from 'react-router-dom'
import Header from './components/Header'
import { ToastContainer } from "react-toastify";
import './App.css'

function App() {

  return (
    <>
    <Header/>
      <Routes>
      <Route path="/" element={<JobListing/>}></Route>
      <Route path="/jobs/:jobId" element={<JobDetails/>}></Route>
      <Route path="/post-a-job" element={<PostAJob/>}></Route>
      </Routes>
      <ToastContainer autoClose={3000} position="bottom-right" />
    </>
  )
}

export default App
