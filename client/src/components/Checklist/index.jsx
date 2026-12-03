import React, { useState } from 'react'
import AddToSearch from '../AddToSearch'


export default function Checklist(handleAdd) {

  return (
    <>
        <div className='tabs'>
            <ul>
                <li>Wheelchair <AddToSearch handleAdd={handleAdd}/></li>
                <li>Outdoors <AddToSearch handleAdd={handleAdd}/></li>
                <li>Indoors <AddToSearch handleAdd={handleAdd}/></li>
                <li>Museum <AddToSearch handleAdd={handleAdd}/></li>
                <li>Group session <AddToSearch handleAdd={handleAdd}/></li>
                <li>Arts & Crafts <AddToSearch handleAdd={handleAdd}/></li>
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

