import './App.css';
import Conditional from './components/Conditional';
import Gallery from './components/Gallery';
import People from './components/People';
import About from './views/About';
import Contact from './views/Contact';
import Profile from './views/Profile';
function App() {

  const courseName = "React course";
  const courseAcademy = "Kimit"

  const personOne = { name: "Maria Skłodowska-Curie", img: "szV5sdG", profession: "physicist and chemist", numOfAwards: 4, awards: "Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal", discoverd: "polonium (chemical element)" }
  const personTwo = { name: "Katsuko Saruhashi", img: "YfeOqp2", profession: "geochemist", numOfAwards: 2, awards: "Miyake Prize for geochemistry, Tanaka Prize", discoverd: "a method for measuring carbon dioxide in seawater" }
  return (
    <div>
      <About course={courseName} academy={courseAcademy} />
      <hr />
      <Profile />
      <hr />
      <Contact />
      <hr />
      <Gallery personData={personOne} />
      <Gallery personData={personTwo} />
      <hr />
      <Conditional />
      <hr />
      <People />
    </div>
  )
}

export default App;
