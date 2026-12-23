import React, { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import { me } from "./features/auth";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "./redux/userSlice";
import Home from "./pages/Home";
import Integration from "./pages/Integration";
import CreateAgent from "./pages/CreateAgent";
import Agents from "./pages/Agents";
import { chat } from "./features/chat";
import {  setAgents, setAgentsLoading } from "./redux/agentSlice";
import { getAllAgent } from "./features/agents/agentApi";
import Pricing from "./pages/Pricing";
import infinityLogo from "@/assets/Infinity Logo.png";


function App() {
  const dispatch = useDispatch();
  
  const { userData, loading } = useSelector((state) => state.auth);
  const [error ,setError] = useState("")

  useEffect(() => {
    const fetchUser  = async () => {
      try {
        const  data  = await me();
        dispatch(setUserData(data));
       
      } catch (error) {
        console.error("Authentication error:", error);
      }
    };
    fetchUser ()
  },[dispatch]);

   const loadAgents = async () => {
      dispatch(setAgentsLoading(true))
    try {
      setError("");
      const data = await getAllAgent();
      dispatch(setAgents(data))
      dispatch(setAgentsLoading(false))
    } catch (err) {
      dispatch(setAgentsLoading(false))
      setError(
        err?.response?.data?.message || "Failed to load agents."
      );
    } 
  };
   useEffect(() => {
    loadAgents();
  }, []);

    if (loading) {
    return  <main
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] px-4 text-white"
        aria-busy="true"
        aria-live="polite"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
        />

        <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
          <img
            src={infinityLogo}
            alt=""
            className="size-20 rounded-3xl object-cover shadow-[0_10px_40px_rgba(255,255,255,0.12)]"
          />
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-100">
            Nexora AI
          </h1>

          <div
            className="mt-9 h-1.5 w-full overflow-hidden rounded-full bg-white/15"
            role="progressbar"
            aria-label="Restoring your session"
          >
            <div className="h-full w-1/3 animate-pulse rounded-full bg-zinc-100" />
          </div>
          <p className="mt-4 text-sm text-zinc-400">Restoring your session…</p>
        </div>
      </main>
  }


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={userData ? <Home/> : <Navigate to={ "/login"} /> } />

          <Route
            path="/login"
            element={userData ? <Navigate to={"/"} /> : <Login />}
          />

          <Route path="/agents" element={userData ? <Agents/> : <Navigate to={ "/login"} /> } />

          <Route path="/integrations" element={userData ? <Integration/> : <Navigate to={ "/login"} /> } />

          <Route path="/pricing" element={userData ? <Pricing/> : <Navigate to={ "/login"} /> } />

          <Route path="/agents/new" element={userData ? <CreateAgent/> : <Navigate to={ "/login"} /> } />
        
    
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
