import React from 'react'
import { Link } from 'react-router';

function LibraryHeader() {
    const libraryTitle = "LIBRARY MANAGEMENT"

    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    const books = [
        {
            code: "SEN0001",
            name: "Software Engineering",
            price: 70
        },
        {
            code: "FIN1001",
            name: "Finance Book",
            price: 50
        },
        {
            code: "ACC0001",
            name: "Master Accounting",
            price: 80
        }
    ]

    let total = 0;
    // total = books.map(book => {return total + book.price})
    total = books.reduce((total, book) => {return total + book.price}, 0)

    return (
        <div>
            {/* <div><h1>{libraryTitle}</h1></div>
            <div><p>This is the library management for student books</p></div> */}
            <div>
                <Link to="/main" style={{paddingRight: '10px'}}>DASHBOARD</Link>
                <Link to="/" style={{paddingRight: '10px'}}>LOGIN</Link>
                <Link to="/office" style={{paddingRight: '10px'}}>OFFICE</Link>
            </div>
            {/* <div>
                <ul>
                    {books.map(book =>
                        <li key={book.code}>{book.name}, {book.code}</li>
                    )}
                </ul>
            </div>

            <div>The total Price for the {books.length} books is: {total}</div> */}
            {/* <div> {books.reduce()} </div> */}
        </div>
    )
}

export default LibraryHeader
