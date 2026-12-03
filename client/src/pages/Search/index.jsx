import React from 'react'
import { Checklist, SearchForm } from '../../components'

export default function Search() {

  return (
    <div id='search-page'>
      {/* <SearchForm handleSearch={handleSearch}/> */}
      <SearchForm />
      <Checklist />
    </div>
  )
}
