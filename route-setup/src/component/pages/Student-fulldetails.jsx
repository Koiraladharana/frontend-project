import { useParams } from "react-router"
import "./studentdetails.css"
import { useEffect, useState } from "react";

export default function Fulldetails(){
    const param = useParams();
    const [student, setStudent] = useState();
    const [loading, setLoading] = useState(true);

    async function getStudent(){
       try {
         const response = await fetch("https://fakestoreapi.com/users/" + param.slug);
         if(!response.ok){
            throw new Error(await response.text());
        }
        const data = await response.json();
        setStudent(data);
        // console.log(data);
       } 
       catch (error) {
        console.log(error);
       }
       finally{
        setLoading(false);
       }
    }

    useEffect(() => {
        getStudent();
    }, [])

    if(loading){
        return <h2>Loading....</h2>;
    }
    if(!student){
        return <h2>Student Details not Found</h2>
    }

    console.log(student)
    return (
       <div>
        <table border="3" cellPadding="11" cellSpacing="0" width="100%">
        <thead>
            <tr>
                <th rowSpan="3">ID</th>
                <th rowSpan="3">Email</th>
                <th  rowSpan="2" colSpan="2">Name</th>
                <th rowSpan="3">Username</th>
                <th rowSpan="3">Phone Number</th>
                <th colSpan="6">Address</th>
                <th rowSpan="3">Action</th>
            </tr>
            <tr>
                <th colSpan="2">Geolocation</th>
                <th rowSpan="2">City</th>
                <th rowSpan="2">Street</th>
                <th rowSpan="2">Number</th>
                <th rowSpan="2">zipcode</th>
            </tr>
            <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <td>Lat</td>
                <td>Long</td>
            </tr>
        </thead>
        <tbody className="t-body">
          <tr>
                <td>{student.id}</td>
                <td>{student.email}</td>
                <td>{student.name.firstname}</td>
                <td>{student.name.lastname}</td>
                <td>{student.username}</td>
                <td>{student.phone}</td>
                <td>{student.address.geolocation.lat}</td>
                <td>{student.address.geolocation.long}</td>
                <td>{student.address.city}</td>
                <td>{student.address.street}</td>
                <td>{student.address.number}</td>
                <td>{student.address.zipcode}</td>
                <td><button className="tableButton" onClick={()=>deleteUser(student.id)}>Delete</button></td>
            </tr>
        </tbody>
    </table>
       </div>
    )
}