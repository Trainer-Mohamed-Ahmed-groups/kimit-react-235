import ShowDetails from "../components/ShowDetails";

export default function About(props) {
    // console.log(props)
    // // console.log(props.course)
    // // console.log(props.academy)

    // const academy = props.academy
    // const course = props.course
    return (
        <div>
            About
            {/* <div>
                {course}
            </div>
            <div>
                {academy}
            </div> */}
            <ShowDetails {...props} />
        </div>
    )
}
