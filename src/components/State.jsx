import { useState } from "react";

export default function State() {
    // var courseName = "React course";
    var [courseName, setCourseName] = useState("React course");
    const [username, setUsername] = useState('Ali')

    const handleClick = () => {
        // courseName = "Frontend development"
        setCourseName("Frontend development")
        console.log(courseName)
    }

    function handleUsernameChange(ev) {
        setUsername(ev.target.value)
        console.log(ev.target.value)
    }

    return (
        <div>
            <h2>State component</h2>
            <button onClick={handleClick}>Click me</button>
            {courseName}
            <div>
                <input type="text" onChange={(ev) => handleUsernameChange(ev)} />
                <div>Username : {username}</div>
            </div>
        </div>
    )
}
