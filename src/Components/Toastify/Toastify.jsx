import React from 'react';
import "./Toastify.css";

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Toastify(){
  const notify = () => toast("If you are not registered then click on Sign Up!");

  return (
    <div className="container">
      <button onClick={notify} className="btn toast-btn">Are You Registered?</button>
      <ToastContainer />
    </div>
  );
}