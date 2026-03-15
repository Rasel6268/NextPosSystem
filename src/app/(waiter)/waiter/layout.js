import React from 'react'

export default function WaiterLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
     

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
       

        {/* Page content */}
        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

      
      </div>
    </div>
  )
}
