import { useState, useEffect } from 'react'
import List from './components/List'
import personService from './services/persons'
import Notification from './components/Notification'

const PersonForm = ({ values, handlers }) => (
  <form>
      <div>name: <input value={values[0]} onChange={handlers[0]}/></div>
      <div>number: <input value={values[1]} onChange={handlers[1]}/></div>
      <div>
        <button onClick={handlers[2]} type="submit">add</button>
      </div>
  </form>
)

const Filter = ({ value, handler }) => (
  <div>
    filter numbers: <input value={value} onChange={handler}/>
  </div>
)

const App = () => {
  
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filterName, setFilterName] = useState('')
  const [eventMessage, setMessage] = useState(['',''])

  useEffect(() => {
    personService.getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const handleNameChange = (event) => setNewName(event.target.value)
  const handleNumberChange = (event) => setNewNumber(event.target.value)
  const handleFilterChange = (event) => setFilterName(event.target.value)
  const handleEventMessage = (message, type) =>{
    const newMessage = [message, type]
    setMessage(newMessage)
    
    setTimeout(() => {
      setMessage(['',''])
    }, 5000)
  }

  const addPerson = (event) => {
    event.preventDefault()
    if (persons.some(person => person.name === newName)){
      const person = persons.find(person => person.name === newName)
      if (window.confirm(`${person.name} is already added to phonebook, replace the old number with a new one?`)){
        const newPerson = { name: person.name, number: newNumber}
        personService.update(person.id, newPerson)
          .then(response => {
            setPersons(persons.map(person => person.id === response.data.id ? response.data : person))
            handleEventMessage(`${newName} number changed`, 'success')
            setNewName('')
            setNewNumber('')
          })
          .catch((error) => {
            handleEventMessage(`${newName} was already removed from server`, 'error')
            setPersons(persons.filter((n)=>n.id !== person.id))
          })
      }
    }else{
      const newPerson = { name: newName, number: newNumber}
      personService.create(newPerson)
        .then(response => {
          setPersons(persons.concat(response.data))
          handleEventMessage(`${newName} added`, 'success')
          setNewName('')
          setNewNumber('')
        })
    }
  }

  const deletePerson = (id) => {
    const person = persons.find(person => person.id === id)
    if (person && window.confirm(`Delete ${person.name} ?`)) {
      
      personService
        .remove(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
        })
        .catch(error => {
          alert(`number was already deleted`)
          setPersons(persons.filter(person => person.id !== id))
        })
    }
  }
  
  const personsToShow = persons.filter(person => person.name.toLowerCase().includes(filterName.toLowerCase()))
  
  return (
    <div>
      <h1>Phonebook</h1>
      <h2>Add new number</h2>
      <Notification message={eventMessage[0]} type={eventMessage[1]}/>
      <PersonForm values={[newName,newNumber]} handlers={[handleNameChange,handleNumberChange,addPerson]}/>
      <h2>Numbers</h2>
      <Filter value={filterName} handler={handleFilterChange}/>
      <List list={personsToShow} btnHandler={deletePerson}/>
    </div>
  )
}

export default App