import axios from 'axios'
import React, { useState } from 'react'
import LibraryButton from './LibraryButton'

function Office() {

    const [officeName, setOfficeName] = useState("")
    const [officeNumber, setOfficeNumber] = useState("")
    const [officeFloor, setOfficeFloor] = useState("")
    const [roomNumber, setRoomNumber] = useState("")

    async function saveOffice() {
        const response = await axios.post("http://localhost:8080/api/offices/save", {
            // name: officeName,
            roomNumber: officeNumber,
            floor: officeFloor
        })

        if (response.status == 201) {
            alert("Save successful");
        } else {
            alert("Save failed");
        }
    }

    async function deleteOffice() {
        const response = await axios.delete(`http://localhost:8080/api/offices/room/${roomNumber}`)

        if (response.status == 200) {
            alert("Office deleted successfully");
        } else {
            alert("Deletion failed");
        }
    }

    return (
        <div>
            {/* <form> */}
            <h1>SAVE OFFICE</h1>
            {/* <div>
                    <label>Office Name: </label><input type='text' onChange={e => setOfficeName(e.target.value)} />
                </div> */}
            <div>
                <label>Office Number: </label><input type='text' onChange={e => setOfficeNumber(e.target.value)} />
            </div>
            <div>
                <label>Office Floor: </label><input type='text' onChange={e => setOfficeFloor(e.target.value)} />
            </div>

            <LibraryButton buttonAction={saveOffice} buttonLabel={"SAVE OFFICE"} />

            <div>
                <h1>REMOVE OFFICE</h1>
                <label>Office Number: </label><input type='text' onChange={e => setRoomNumber(e.target.value)} />
                <LibraryButton buttonAction={deleteOffice} buttonLabel={"DELETE OFFICE"} />
            </div>
            {/* </form> */}
        </div>
    )
}

export default Office
