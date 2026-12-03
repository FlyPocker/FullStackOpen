"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null


  return <div data-testid="notification" className={`max-w-lg rounded-xl ${type === 'success' ? 'bg-green-700' : 'bg-red-800'} text-white font-bold p-2 `}>{message}</div>
}