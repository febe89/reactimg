import axios from 'axios'
import AddEmployee from './AddEmployee'
import Employees from './Employees'
import { useState } from 'react'

const App = () => {
  // const [file, setFile] = useState('')
  // axios.get(`http://localhost:8080/files/file/${1}`).then((res) => setFile(res.data))
  // console.log(file)
  return (
    <div>
      <AddEmployee />
      <Employees />
          <img
      src={`http://localhost:8080/files/file/${1}`}
      alt="Employee"
      style={{ width: "150px", borderRadius: "8px" }}
    />
    </div>
  )
}

export default App
