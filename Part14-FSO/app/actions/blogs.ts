"use server"

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, addLikeBlog } from "../services/blogs"

export type FormErrors = {
  tooShort?: string
  empty?: string
}

export type FormState = {
  values: {
    title: string,
    author: string,
    url: string
  },
  errors?: FormErrors
  success?: boolean
}

export const createBlog = async (prevState: FormState, formData: FormData) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  
  const errors: FormErrors = {}
  const title = formData.get("title") as string
  const author = formData.get("author") as string
  const url = formData.get("url") as string
  const values = { title, author, url }
  if (!title || !author || !url) {
    errors.empty = "All fields are required"
  }
  if (title.length < 5 || author.length < 5 || url.length < 5) {
    errors.tooShort = "All fields must be at least 5 characters long"
  }

  if(Object.keys(errors).length > 0) {
    return { values, errors, success: false }
  }
  
  await addBlog(title, author, url)
  revalidatePath("/blogs")
  return { values, errors: undefined, success: true }
}

export const likeBlog = async (formData: FormData) => {
    const id = formData.get("id") as string
    await addLikeBlog(Number(id))
    revalidatePath(`/blogs/${id}`)
    revalidatePath("/blogs")
}

export const searchBlog = async (formData: FormData) => {
    const title = formData.get("title") as string
    redirect(`/blogs?title=${title}`)
}
