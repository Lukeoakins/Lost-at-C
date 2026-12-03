import React from 'react'
import { useState } from 'react'

export default function SearchForm({handleSearch}) {
    const [inputValue, setInputValue] = useState('')


    function handleInput(e) {
        const newInput= e.target.value
        setInputValue(newInput)
    }

    function handleSubmit(e) {
        e.preventDefault()
        handleSearch(inputValue)
        setInputValue('')
    }

  return (
    <>
        <div id='form-container'>
            <form onSubmit={handleSubmit}> 
                <input type='text'  
                    onChange={handleInput} 
                    value={inputValue}  
                    placeholder='Search for activities'  
                    className='search-bar'
                    required
                />
                <input type='submit' value='Search' className='submit-button'/>
            </form>
        </div>
    </>
  )
}
