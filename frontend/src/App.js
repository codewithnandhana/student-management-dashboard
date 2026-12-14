import { useState,useEffect} from 'react';
import API from './api';

function App() {
  const [students,setStudents]=useState([])

  const [name,setName]=useState('')
  const[email,setEmail]=useState('')
  const[age,setAge]=useState('')

  const [search,setSearch]=useState("")

  const fetchStudents=()=>{
    API.get('students/')
    .then((response)=>{
      setStudents(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  }
 useEffect(()=>{
  fetchStudents()
 },[])

  const addStudent=(e)=>{
    e.preventDefault()
    API.post('students/',{
      name:name,
      email:email,
      age:age
    })
    .then(()=>{
      setName('')
      setEmail('')
      setAge('')
      fetchStudents()
    })
    .catch((error)=>{
      console.log(error)
    })
  }

  const deleteStudent=(id)=>{
      API.delete('students/',{data:{
        id:id
      }})
    
     .then(()=>{
      fetchStudents()
    })
    .catch((error)=>{
      console.log(error)
    })
    }
    
    const updateStudent=(student)=>{
      const updateName=prompt('enter name:',student.name)
      const updateEmail=prompt('enter email:',student.email)
      const updateAge=prompt('enter age:',student.age)
     
      API.put('students/',{
        id:student.id,
        name:updateName,
        email:updateEmail,
        age:updateAge
      })
      .then(()=>{
        fetchStudents()
      })
      .catch((error)=>{
        console.log(error.response?.data||error)
      })
    }
  return (
<div>
<h1>mangement</h1>
<input type='text' placeholder='search' value={search} onChange={(e)=>setSearch(e.target.value)}/>
<form onSubmit={addStudent}>
<input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
<input type="text" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
<input type="text" placeholder="age" value={age} onChange={(e) => setAge(e.target.value)} />
<button type="submit">add</button>
</form>
  <h1>student list</h1>
  {students.filter((student)=>
  student.name.toLowerCase().includes(search.toLowerCase()))
  .map((student)=>(
    <div key={student.id}>
      <h2>{student.name}</h2>
      <p>{student.email}</p>
      <p>{student.age}</p>
      <button onClick={()=>deleteStudent(student.id)}>del</button>
      <button onClick={()=>updateStudent(student)}>edit</button>
    </div>
  ))}
</div>
  );
}

export default App;
