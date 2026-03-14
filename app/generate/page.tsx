"use client"
import { supabase } from "@/lib/supabase"
import { useState } from "react"
import jsPDF from "jspdf"

export default function GeneratePage() {

  const [website, setWebsite] = useState("")
  const [company, setCompany] = useState("")
  const [email, setEmail] = useState("")
  const [country, setCountry] = useState("")
  const [policy, setPolicy] = useState("")
  const [error, setError] = useState("")
  const [region, setRegion] = useState("international")

  const [cookies, setCookies] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [login, setLogin] = useState(false)
  const [payments, setPayments] = useState(false)
  const [newsletter, setNewsletter] = useState(false)

  async function generatePolicy() {

    if (!website || !company || !email || !country) {
      setError("Please fill all required fields.")
      return
    }

    setError("")

    let featuresSection = ""

    if (cookies) {
      featuresSection += `
Cookies
We use cookies to enhance user experience and analyze website usage.
`
    }

    if (analytics) {
      featuresSection += `
Analytics
We may use analytics services such as Google Analytics to understand how users interact with our website.
`
    }

    if (login) {
      featuresSection += `
User Accounts
Users may create accounts on our platform. Personal data may be stored for authentication and service functionality.
`
    }

    if (payments) {
      featuresSection += `
Payments
Payments may be processed through secure third-party payment processors.
`
    }

    if (newsletter) {
      featuresSection += `
Newsletter
Users may subscribe to receive updates and marketing communications.
`
    }

    let regionSection = ""

    if (region === "gdpr") {
      regionSection = `
GDPR Compliance
Users located in the European Economic Area have the right to access, update or delete their personal information.

Users may also request restriction of data processing and data portability.
`
    }

    if (region === "usa") {
      regionSection = `
CCPA Privacy Rights (California Residents)

Under the California Consumer Privacy Act users may request access to collected personal information and request deletion of their data.
`
    }

    if (region === "canada") {
      regionSection = `
PIPEDA Compliance

We comply with Canada's Personal Information Protection and Electronic Documents Act which protects personal data and privacy rights.
`
    }

    if (region === "international") {
      regionSection = `
International Data Transfers

Users accessing the website from outside the operating country acknowledge that data may be transferred internationally.
`
    }

    const text = `
PRIVACY POLICY
Last updated: ${new Date().toDateString()}

Introduction
This Privacy Policy explains how ${company} collects and protects information of users visiting ${website}.

Information We Collect
We may collect personal information such as email addresses, usage data, and device information.

Features Used
${featuresSection}

Legal Compliance
${regionSection}

Data Retention
We retain personal data only as long as necessary for the purposes described in this policy.

Children's Privacy
Our services are not intended for children under 13 years old.

Security
We implement reasonable technical and organizational measures to protect personal information.

Changes to This Policy
We may update this Privacy Policy periodically.

Contact Information
${company}
Email: ${email}
Location: ${country}

Generated using Privacy Policy Generator
`

    setPolicy(text)
      const { data: { user } } = await supabase.auth.getUser()

    await supabase.from("policies").insert([
    {
      user_id: user?.id,
      website: website,
      policy: text
    }
    ])
      

    if (error) {
      console.error("Supabase error:", error)
    } else {
     console.log("Saved:", user)
    }

  }

  function copyPolicy() {
    navigator.clipboard.writeText(policy)
    alert("Policy copied to clipboard")
  }

  function downloadPDF() {

    const doc = new jsPDF()

    const lines = doc.splitTextToSize(policy, 180)

    doc.text(lines, 10, 10)

    doc.save("privacy-policy.pdf")
  }

  return (

    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">

      <div className="bg-white shadow-xl rounded-xl p-10 w-full max-w-xl">

        <h1 className="text-3xl font-bold text-center mb-2">
          Privacy Policy Generator
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Generate a professional privacy policy in seconds.
        </p>

        <div className="space-y-5">

          <div>
            <label className="text-sm font-medium">Website name</label>
            <input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full border rounded-lg p-3 mt-1"
              placeholder="example.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Company name</label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full border rounded-lg p-3 mt-1"
              placeholder="Your company"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Contact email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-3 mt-1"
              placeholder="contact@company.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Country</label>
            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full border rounded-lg p-3 mt-1"
              placeholder="United States"
            />
          </div>

          {/* REGION */}

          <div className="pt-4">

            <h3 className="font-semibold text-lg mb-3">
              Legal Region
            </h3>

            <div className="grid grid-cols-2 gap-3 text-sm">

              <label className="flex items-center gap-2">
                <input type="radio" checked={region==="usa"} onChange={()=>setRegion("usa")} />
                🇺🇸 USA
              </label>

              <label className="flex items-center gap-2">
                <input type="radio" checked={region==="gdpr"} onChange={()=>setRegion("gdpr")} />
                🇪🇺 GDPR
              </label>

              <label className="flex items-center gap-2">
                <input type="radio" checked={region==="canada"} onChange={()=>setRegion("canada")} />
                🇨🇦 Canada
              </label>

              <label className="flex items-center gap-2">
                <input type="radio" checked={region==="international"} onChange={()=>setRegion("international")} />
                🌍 International
              </label>

            </div>

          </div>

          {/* FEATURES */}

          <div>

            <h3 className="font-semibold text-lg mb-3">
              Website Features
            </h3>

            <div className="grid grid-cols-2 gap-3 text-sm">

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={cookies} onChange={()=>setCookies(!cookies)} />
                Cookies
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={analytics} onChange={()=>setAnalytics(!analytics)} />
                Google Analytics
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={login} onChange={()=>setLogin(!login)} />
                Login system
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={payments} onChange={()=>setPayments(!payments)} />
                Payments
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" checked={newsletter} onChange={()=>setNewsletter(!newsletter)} />
                Newsletter
              </label>

            </div>

          </div>

          <button
            onClick={generatePolicy}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800"
          >
            Generate Privacy Policy
          </button>

          {error && (
            <p className="text-red-500 text-center text-sm">
              {error}
            </p>
          )}

        </div>

        {policy && (

          <div className="mt-10">

            <h2 className="text-xl font-semibold mb-3">
              Your Privacy Policy
            </h2>

            <div className="border rounded-lg bg-gray-50 p-4 h-96 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed">
              {policy}
            </div>

            <div className="flex gap-4 mt-5">

              <button
                onClick={copyPolicy}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Copy
              </button>

              <button
                onClick={downloadPDF}
                className="bg-green-600 text-white px-5 py-2 rounded-lg"
              >
                Download PDF
              </button>

            </div>

          </div>

        )}

      </div>

    </main>

  )
}