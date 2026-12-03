"use client"

import { useActionState, useEffect, useRef } from "react"
import { createBlog, type FormState } from "@/app/actions/blogs"
import { useRouter } from "next/navigation"
import { useNotification } from "@/app/components/NotificationContext"
import InputField from "@/app/components/InputField"

const initialState: FormState = {
  values: {
    title: "",
    author: "",
    url: ""
  },
  errors: undefined,
  success: false
}

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, initialState)
  const { showNotification } = useNotification()
  const router = useRouter()
  const handledState = useRef(initialState)

  useEffect(() => {
    if (state.success && state !== handledState.current) {
      handledState.current = state
      showNotification("Blog created successfully", "success")
      router.push("/blogs")
    }
  }, [state.success, showNotification, router])
  return (
    <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
      <h2 className="font-bold text-xl">Create a new blog</h2>
      <form action={formAction} className="flex flex-col gap-1 mt-4">
        <div>
          <InputField
            label="Title"
            name="title"
            defaultValue={state.values.title}
            required
          />
          
        </div>
        <div>
          <InputField
            label="Author"
            name="author"
            defaultValue={state.values.author}
            required
          />
        </div>
        <div>
          <InputField
            label="URL"
            name="url"
            defaultValue={state.values.url}
            required
          />
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm"
        >
          Create
        </button>
        {state.errors && <p style={{ color: "red" }}>{state.errors.empty || state.errors.tooShort}</p>}
      </form>
    </div>
  )
}

export default NewBlog