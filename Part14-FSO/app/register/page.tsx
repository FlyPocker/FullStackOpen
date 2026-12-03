"use client"

import { useActionState } from "react"
import { registerUser, type FormState } from "../actions/users"
import InputField from "@/app/components/InputField"

const initialState: FormState = {
  values: {
    username: "",
    name: ""
  },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)
  
  return (
    <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
      <h2 className="font-bold text-xl">Register</h2>
      <form action={formAction} className="flex flex-col gap-1 mt-4">
        <div>
          <InputField
            label="Username"
            type="text"
            name="username"
            defaultValue={state.values.username}
            required
          />
        </div>
        <div>
          <InputField
            label="Name"
            type="text"
            name="name"
            defaultValue={state.values.name}
            required
          />
        </div>
        <div>
          <InputField label="Password" type="password" name="password" required />
        </div>
        <div>
          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            required
          />
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm"
        >
          Register
        </button>
        {state.errors?.username && <p data-testid="username-error" style={{ color: "red" }}>{state.errors.username}</p>}
        {state.errors?.password && <p data-testid="password-error" style={{ color: "red" }}>{state.errors.password}</p>}
        {state.errors?.passwordConfirm && <p data-testid="passwordConfirm-error" style={{ color: "red" }}>{state.errors.passwordConfirm}</p>}
      </form>
    </div>
  )
}