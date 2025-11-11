import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [value, setValue] = useState('')
  const [rates, setRates] = useState({})
  const [moneda, setMoneda] = useState(null)

  const handleChange = (event) => {
    setValue(event.target.value)
    // console.log('Change', value);
    
  }

  const onSubmit = (event) => {
    event.preventDefault()
    setMoneda(value)
    // console.log('submit', moneda);
    
  }

  useEffect( () => {
    // console.log('Effect activado, la moneda es', moneda);
    if (moneda) {
      axios
        .get(`https://v6.exchangerate-api.com/v6/220d30094321b52d451380e8/latest/${moneda}`)
        .then(response => {
          setRates(response.data.conversion_rates)
      })
    }
  }, [moneda] )
  return (
    <div>
      <form onSubmit={onSubmit}>
        moneda: <input value={value} onChange={handleChange} />
        <button type='submit'>Buscar divisas</button>
      </form>
      <pre>
        {JSON.stringify(rates, null, 2)}
      </pre>
    </div>
  )
}

export default App
