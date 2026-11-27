import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div>
       <h2>Navbar</h2>
      {children}
      <h2>Footer</h2>
    </div>
  )
}

export default layout
