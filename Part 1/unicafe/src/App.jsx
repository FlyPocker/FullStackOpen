import { useState } from 'react'

const Header = ({ text }) => <><h1>{text}</h1></>
const Button = ({ onClick, text }) => <><button onClick = {onClick}>{text}</button></>
const Buttons = ({ onClick }) => {
  return(
    <>
    <Button onClick={onClick[0]} text='good'/>
    <Button onClick={onClick[1]} text='neutral'/>
    <Button onClick={onClick[2]} text='bad'/>
    </>
  )
}
const StatisticLine = ({ text, value }) => <tr><td>{text}</td><td>{value}</td></tr>
const Statistics = ({ text, value }) => {
  const [good, neutral, bad] = value
  const all = good + neutral + bad
  const average = () => (good - bad) / all
  const positive = () => (good * 100) / all + '%'
  if (value[0] === value[1] && value[1] === value[2] && value[0] === 0) {
    return (<div>{'No feedback given'}</div>)
  }
  return(
    <table>
      <tbody>
        <StatisticLine text={text[0]} value={good}/>
        <StatisticLine text={text[1]} value={neutral}/>
        <StatisticLine text={text[2]} value={bad}/>
        <StatisticLine text='all' value={all}/>
        <StatisticLine text={text[3]} value={average()}/>
        <StatisticLine text={text[4]} value={positive()}/>
      </tbody>
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const handleGood = () => setGood(good + 1)
  const handleNeutral = () => setNeutral(neutral + 1)
  const handleBad = () => setBad(bad + 1)
  return (
    <div>
      <Header text = 'give feedback'/>
      <Buttons onClick = {[handleGood,handleNeutral,handleBad]}/>
      <Header text = 'statistics'/>
      <Statistics text = {['good','neutral','bad','average','positive']} value = {[good,neutral,bad]}/>
    </div>
  )
}

export default App