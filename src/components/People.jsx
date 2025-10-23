import { people, people2 } from "../data/persons"

export default function People() {


    const list = people.map((person, index) =>
        <li key={index}>{person}</li>
    )
    return (
        <div>
            <h2>People</h2>
            <ul>
                {list}
            </ul>
            <ol>
                {people2.map(person =>
                    <li key={person.id}>
                        {person.name} - {person.profession}
                    </li>
                )}
            </ol>
        </div>
    )
}
