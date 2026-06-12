import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom';

export default function Home() {

    const { id } = useParams();

    const [employee, setEmployee] = useState([]);

    // SEARCH STATE
    const [searchTerm, setSearchTerm] = useState("");

    // SORT STATE
    const [sortOrder, setSortOrder] = useState("asc");

    useEffect(() => {
        loadEmployee();
    }, [])

    const loadEmployee = async () => {
        const result = await axios.get("http://localhost:8080/api/main/employee");
        setEmployee(result.data);
    }

    // DELETE FUNCTION
    const deleteEmployee = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if(confirmDelete){
            await axios.delete(`http://localhost:8080/api/main/employee/${id}`);
            loadEmployee();
        }
    }

    // FILTER + SORT EMPLOYEES
    const filteredEmployees = employee

    .filter((emp) =>
        emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    .sort((a, b) => {

        if(sortOrder === "asc"){
            return a.firstName.localeCompare(b.firstName);
        }
        else{
            return b.firstName.localeCompare(a.firstName);
        }

    });

    return (
        <div className='container'>

            <div className='py-4'>

                {/* EMPLOYEE COUNT */}
                <div className='alert alert-primary'>
                    Total Employees: {employee.length}
                </div>

                <h6 className='mb-3 text-secondary'>
                {new Date().toLocaleString()}
                </h6>

                {/* SEARCH BAR */}
                <input
                    type="text"
                    className='form-control mb-3'
                    placeholder='Search Employee...'
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* SORT DROPDOWN */}
                <select
                    className='form-select mb-3'
                    onChange={(e) => setSortOrder(e.target.value)}
                >

                    <option value="asc">
                        Sort A-Z
                    </option>

                    <option value="desc">
                        Sort Z-A
                    </option>

                </select>

                <table className="table border shadow">

                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">First Name</th>
                            <th scope="col">Last Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            filteredEmployees.length > 0 ?

                            filteredEmployees.map((emp) => (
                                <tr key={emp.id}>

                                    <th scope="row">{emp.id}</th>
                                    <td>{emp.firstName}</td>
                                    <td>{emp.lastName}</td>
                                    <td>{emp.email}</td>

                                    <td>

                                        <Link
                                            to={`/viewEmployee/${emp.id}`}
                                            className='btn btn-primary mx-2'
                                        >
                                            View
                                        </Link>

                                        <Link
                                            to={`/editEmployee/${emp.id}`}
                                            className='btn btn-outline-primary mx-2'
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className='btn btn-danger mx-2'
                                            onClick={() => deleteEmployee(emp.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>
                            ))

                            :

                            (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className='text-center text-danger fw-bold'
                                    >
                                        No Employees Found
                                    </td>
                                </tr>
                            )
                        }

                    </tbody>

                </table>

            </div>

        </div>
    )
}