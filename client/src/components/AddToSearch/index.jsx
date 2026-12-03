import {React, useState} from 'react'
import './style.css'

export default function AddToSearch() {
        const [addFilter, setAddFilter] = useState(false)
    
    const handleAdd = (e) => {
        console.log(e.target.checked)
        setAddFilter(e.target.checked)
    }
  return (
    <>
        <span>
        <input type="checkbox" 
            name="addFilter"
            id="addFilter"
            checked={addFilter}
            onChange={handleAdd}
        />
        </span>

    </>
    )
}
