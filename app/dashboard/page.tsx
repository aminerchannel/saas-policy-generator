"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function Dashboard() {

  const [policies, setPolicies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
    const router = useRouter()

  useEffect(() => {

    async function fetchPolicies() {

      const { data: { user } } = await supabase.auth.getUser()
      if(!user){
        router.push("/login")
        return
      }
      const { data, error } = await supabase
      .from("policies")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at",{ascending:false})

      if (error) {
        console.error(error)
      } else {
        setPolicies(data || [])
      }

      setLoading(false)
    }

    fetchPolicies()

  }, [router])

  return (
    <main className="min-h-screen bg-gray-50 p-10">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Your Generated Policies
        </h1>

        {loading && <p>Loading policies...</p>}

        {!loading && policies.length === 0 && (
          <p className="text-gray-500">No policies generated yet.</p>
        )}

        <div className="space-y-4">

          {policies.map((policy) => (

            <div
              key={policy.id}
              className="bg-white p-6 rounded-xl shadow"
            >

              <h2 className="font-semibold text-lg">
                {policy.website}
              </h2>

              <p className="text-gray-500 text-sm mb-4">
                {new Date(policy.created_at).toLocaleString()}
              </p>

              <details className="text-sm text-gray-700">
                <summary className="cursor-pointer">
                  View Policy
                </summary>

                <pre className="mt-3 whitespace-pre-wrap">
                  {policy.policy}
                </pre>
              </details>

            </div>

          ))}

        </div>

      </div>

    </main>
  )
}