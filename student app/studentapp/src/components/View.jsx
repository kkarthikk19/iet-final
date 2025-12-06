import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const View = () => {
  var [student, setstudent] = useState([])
  var navigate=useNavigate()
  
  axios.get("http://localhost:3004/view")
    .then((res) => {
    setstudent(res.data)
    })
  
  
  const handledelete = (id) => {
    axios.delete("http://localhost:3004/remove/" + id)
      .then((res) => {
      alert(res.data)
    })
  }

  const handleupdate = (val) => {
    navigate("/add", { state: { val } })
  }
  return (
      <div>
        <br /><br /><br />
           <TableContainer>
              <Table>
                  <TableHead>
                      <TableRow>
                        <TableCell>Full name</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Year</TableCell>
                      </TableRow>
                  </TableHead>
          <TableBody>
            {student.map((val) => {
              return (
           
                              <TableRow>
                                <TableCell>{val.name}</TableCell>
                                <TableCell>{val.age}</TableCell>
                                <TableCell>{val.department}</TableCell>
                  <TableCell>{val.year}</TableCell>
                  <Button variant='contained' onClick={() => { handledelete(val._id) }} >Delete </Button> 
                  <Button variant='contained' onClick={()=>{ handleupdate(val) }} >update</Button>
                              </TableRow>
              )
              })}

                  </TableBody>
              </Table>
          </TableContainer>
    </div>
  )
}

export default View