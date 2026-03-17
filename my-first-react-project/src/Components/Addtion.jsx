import React, { useRef, useState } from 'react'
 

function Addition() {
    
    const num1ref = useRef(null)
    const num2ref = useRef(null)
    const resultRef = useRef(null)
    const [result, setResult] = useState(null)
    let  addlogics = (e) => {
        e.preventDefault()
        let num1 = num1ref.current.value 
        let num2 = num2ref.current.value
        let n1 = parseFloat(num1) 
        let n2 = parseFloat(num2)
        let sum = n1 + n2
        resultRef.current.value = sum;
        console.log(sum)
        setResult(sum)
        num1ref.current.value = ''
        num2ref.current.value = ''
    
    }

  return (
    <>
        <form onSubmit={addlogics}>
      <input type="number" ref={num1ref} placeholder='Enter the First Number'/>
      <input type="number" ref={num2ref} placeholder='Enter the Second Number'/>
      <button type='submit'>Add</button>
      <input type="number" ref={resultRef} placeholder='Result' readOnly />
    </form>
 {/* {result !== null && <h1>{result}</h1>} */}
    </>
  )
}

export default Addition
