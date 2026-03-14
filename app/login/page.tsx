"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function LoginPage() {

  const router = useRouter()

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [mode,setMode] = useState<"login"|"signup">("login")
  const [loading,setLoading] = useState(false)
  useEffect(()=>{

  async function checkUser(){
    const { data:{session} } = await supabase.auth.getSession()

    if(session){
      router.push("/dashboard")
    }
  }

  checkUser()

},[])

  async function handleAuth(){

    setLoading(true)

    if(mode === "signup"){

      const { error } = await supabase.auth.signUp({
        email,
        password
      })

      if(error){
        alert(error.message)
      }else{
        alert("Check your email to confirm your account")
      }

    }else{

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if(error){
        alert(error.message)
      }else{
        router.push("/dashboard")
      }

    }

    setLoading(false)
  }

  return (

    <main className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="bg-white p-10 rounded-2xl shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          {mode === "login" ? "Login" : "Create Account"}
        </h1>

        <input
          placeholder="Email"
          className="border p-3 w-full mb-3 rounded-lg"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 w-full mb-6 rounded-lg"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={handleAuth}
          disabled={loading}
          className="bg-blue-600 text-white w-full p-3 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Loading..." : mode === "login" ? "Login" : "Create Account"}
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">

          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"
          }

          <button
            onClick={()=>setMode(mode==="login"?"signup":"login")}
            className="text-blue-600 ml-2 font-medium"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </button>

        </p>

      </div>

    </main>

  )
}