import { useEffect, useState } from "react";
import './student.css'
import { Link } from "react-router";

export default function Card(){
    const [students, setStudents] = useState([]);

     async function studentFetch() {
    try {
      const response = await fetch("https://fakestoreapi.com/users");
      if(!response.ok){
        throw new Error(await response.text())
      }
      const data = await response.json();
      console.log(data);
      setStudents(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() =>{
    studentFetch();
  }, []);

  return (
    <>
    <h1>Students ID Card</h1>
    <div className="main-container">
    {students.map((student)=>{
      return <Link to={"/cards/" + student.id} key={student.id}>
         <><div className="full-card">
            <div className="card-header">
          <h2>Public Higher SEC. School</h2>
          <h5>Morang, BRT-04 | Estd. 2059</h5>
        </div>
        <div className="image-contaner">
          <img src="src/assets/images.jpeg" alt="person" />
        </div>
        <div className="student-info">
          <h4>{student.name.firstname + ' ' + student.name.lastname}</h4>
          <div className="idDiv">
            <p >ID</p>
            <p>: {student.id}</p>
          </div>
          <div className="emailDiv">
            <p>Email</p>
            <p>:  {student.email}</p>
          </div>
          <div className="phoneDiv">
            <p>Phone</p>
            <p >: {student.phone}</p>
          </div>
          <div className="addressDiv">
            <p >Address</p>
            <p>: {student.address.city + ', ' + student.address.street + '-'+ student.address.number}</p>
          </div>
        </div>
        <div className="last-card-section">
          <p>If found please return it to the school.</p>
        </div>
        </div>
        </>
        </Link>
    })}
    </div>
    </>
  )
     
}