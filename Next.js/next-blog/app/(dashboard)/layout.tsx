import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div>
       <h2>Dashboard Navbar</h2>
      {children}
      <h2>Dashboard Footer</h2>
    </div>
  )
}

export default layout
