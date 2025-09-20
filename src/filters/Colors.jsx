

const Colors = ({label, inputCss,style}) => {
  return (
    <div>


        <div>
            <input type="radio" name="color" id={label} className={inputCss} style={style}/>
            <label htmlFor={label} className='md:ml-1 md:text-sm hidden '>
                 {label}
            </label>
        </div>

       
    </div>
  )
}

export default Colors