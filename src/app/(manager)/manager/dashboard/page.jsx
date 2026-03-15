'use client'
import { useAuth } from '@/context/AuthProvider'
import React from 'react'

export default function Dashboard() {
    const {user} =useAuth()
    console.log(user)
  return (
    <div>
      <h1>this is manager dashboard</h1>
    </div>
  )
}
