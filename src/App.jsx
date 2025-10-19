import './App.css';
import Bio from './components/Example';
import FirstComponent from './components/FirstComponent';

function App() {

  var courseName = "React course";
  function sayHello() {
    console.log("Hello");
  }


  return (
    <div>
      This is division
      <FirstComponent />
      <Profile />
      {courseName}
      {
        // Ternary if condition
        courseName === "React course" ? 'OK' : 'No'
      }
      <hr />
      <button onClick={sayHello}>Click me</button>
      <Bio />
    </div>
  )
}

export default App;

function Profile() {
  return (
    <img
      src="https://i.imgur.com/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}
