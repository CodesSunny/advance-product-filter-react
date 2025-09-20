const Categories = ({label, inputCss}) => {
  
    
    
  return (
    <div >

        <div>
            <input type="radio" name="category" id={label}  className= {inputCss } />
            <label htmlFor={label} className="ml-2"> {label} </label>
        </div>


    </div>
  )
}

export default Categories