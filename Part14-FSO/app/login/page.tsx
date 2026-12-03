"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import InputField from "@/app/components/InputField"
import { useNotification } from "@/app/components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("Logged in successfully", "success")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
      <h2 className="font-bold text-xl">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-1 mt-4">
        <div>
          <InputField label="Username" type="text" name="username" required />
        </div>
        <div>
          <InputField label="Password" type="password" name="password" required />
        </div>
        <button
          type="submit"
          data-testid="login-button"
          className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm"
        >
          Login
        </button>
        {error && <p data-testid="error-message" style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  )
}