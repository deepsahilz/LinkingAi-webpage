import React from 'react'


const bracketline = ({children,className,stroke=1}) => {
  return (
    
    <div className={`flex justify-center h-4 gap-2 items-center ${className||""}`}>
        <div className='h-full'>
        <svg className='' 
        width="100%"
        height="100%"
        viewBox="0 0 5 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        >
        <path d="M5 0.822266H1V12.8223H5" stroke="url(#bracket-left)" stroke-width={stroke} />
        <defs>
            <linearGradient id="bracket-left" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4cf5ef" />
            <stop offset="100%" stopColor="#4b31f5" />
            </linearGradient>
        </defs>
        </svg>
        </div>

          <h4 className='text-center'>{children}</h4>

        <div className='h-full'>
        <svg
      width="100%"
      height="100%"
      viewBox="0 0 5 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M-2.98023e-08 0.822266H4V12.8223H-2.98023e-08"
        stroke="url(#brackets-right)"
        stroke-width={stroke}
      />
      <defs>
        <linearGradient
          id="brackets-right"
          x1="14.635%"
          x2="14.635%"
          y1="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4cf5ef" />
          <stop offset="100%" stopColor="#4b31f5" />
        </linearGradient>
      </defs>
        </svg>
        </div>

    </div>

  )
}

export default bracketline