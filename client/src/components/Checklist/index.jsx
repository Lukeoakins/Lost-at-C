import React, { useState } from 'react'
import AddToSearch from '../AddToSearch'

export default function Checklist(handleAdd) {

  return (
    <>
        <div className='tabs'>
            <ul>
                <li className='tags'>Wheelchair <AddToSearch handleAdd={handleAdd}/></li>
                <li className='tags'>Outdoors <AddToSearch handleAdd={handleAdd}/></li>
                <li className='tags'>Indoors <AddToSearch handleAdd={handleAdd}/></li>
                <li className='tags'>Museum <AddToSearch handleAdd={handleAdd}/></li>
                <li className='tags'>Group session <AddToSearch handleAdd={handleAdd}/></li>
                <li className='tags'>Arts & Crafts <AddToSearch handleAdd={handleAdd}/></li>
            </ul>

        </div>
        <div>
            <h2>Send Accessibility </h2>
            <ul>
                <li>Quiet Space</li>
                <li>Sensory Environment</li>
                <li>Physical Accessibility</li>
                <li>Staff Training & SEND Awareness</li>
                <li>Communication & Learning Support</li>
                <li>Group Setting & Supervision</li>
            </ul>

        </div>
    </>
    )
}

