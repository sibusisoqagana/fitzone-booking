// this is the main componeny  holds all og the data


import React, { useState, useEffect  } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ClassList from './components/ClassList'

function App() {
    // this is where i stored my the class info 
    // i used useState so the page updates when bookings change

  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "Yoga",
      trainer: "Bontle",
      availableSlots: 5
    },
    {
      id: 2,
      name: "Spin Class",
      trainer: "Asiphe",
      availableSlots: 3
    },
    {
      id: 3,
      name: "Strength Training",
      trainer: "Sibusiso",
      availableSlots: 8
    },
    {
      id: 4,
      name: "Zumba",
      trainer: "Siphesihle",
      availableSlots: 2
    },
    {
      id: 5,
      name: "Pilates",
      trainer: "Sipho",
      availableSlots: 6
    }
  ])
  // useEffect to log when the app starts

  useEffect(() => {
    console.log('FitZone Booking System loaded')
  }, [])

  // this function gets called when someone clicks the booj button
  // it finds the class and decreases the slots by 1
  // it also makes sure slots dont go below zero

function bookClass(id) {
    setClasses(prev => {
      return prev.map(c => {
        if (c.id === id && c.availableSlots > 0) {
          return { ...c, availableSlots: c.availableSlots - 1 }
        }
        return c
      })
    })
    
    // this prints to console everytime a booking happens
    console.log('Class bookings updated.')
  }

  return (
    <div>
      <Header />
      <ClassList classes={classes} onBook={bookClass} />
      <Footer />
    </div>
  )
}

export default App