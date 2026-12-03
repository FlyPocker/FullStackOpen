"use server"

import { revalidatePath } from "next/cache"
import { addToReadingList, removeFromReadingList, setReadingListStatus } from "../services/readingLists"

export const addBlogToReadingList = async (formData: FormData) => {
    const id = formData.get("id") as string
    const isInReadingList = formData.get("isInReadingList") === "true"
    if (isInReadingList) {
        await removeFromReadingList(Number(id))
    }else{
        await addToReadingList(Number(id))
    }
    revalidatePath(`/me`)
    revalidatePath(`/blogs/${id}`)
}

export const updateReadingListStatus = async (formData: FormData) => {
    const blogId = Number(formData.get("blogId"))
    const read = formData.get("read")
    if (!Number.isInteger(blogId) || blogId < 1 || (read !== "true" && read !== "false")) {
        throw new Error("Invalid reading list update")
    }

    await setReadingListStatus(blogId, read === "true")
    revalidatePath("/me")
}