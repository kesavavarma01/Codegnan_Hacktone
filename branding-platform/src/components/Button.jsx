import React from 'react'
export default function Button({children, className='', onClick, filled=false, small=false, ...rest}){
  return (
    <button onClick={onClick} className={`btn ${filled? 'btn-filled':''} ${small? 'small':''} ${className}`} {...rest}>{children}</button>
  )
}