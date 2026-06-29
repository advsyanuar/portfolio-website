import React, { type ReactNode } from 'react'

const ReactWrapper = ({children}: {children: ReactNode}) => {
  return (
    <>{children}</>
  )
}

export default ReactWrapper