
export default function ShowDetails({ course, academy }) {
    const person = { name: "Ali", age: 20 }

    const { name, age } = person

    console.log(name)
    console.log(age)
    return (
        <div>
            ShowDetails {course} - {academy}
        </div>
    )
}
