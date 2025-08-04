import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Student from "./components/Student";


function App() {
  const students = [
    { name: "Alice", age: 20 },
    { name: "Bob", age: 22 },
    { name: "Charlie", age: 19 },
    { name: "David", age: 25 },
    { name: "Csilla", age: 40 },
  ];

  const [count, setCount] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null); 
  
  const onClickStudent = (studentName) => {
    setSelectedStudent(studentName);
  };

  const handleClick = () => {
    if (count < students.length) {
      setCount(count + 1);
    }
  };

  return (
    <div>
      <h1>Students</h1>

      <ul>
        {students.slice(0, count).map((student, index) => (
          <Student
            key={index}
            name={student.name}
            age={student.age}
            onClickStudent={onClickStudent} // ✅ Pass the function as prop
          />
        ))}
      </ul>

      <button onClick={handleClick} disabled={count >= students.length}>
        Show Next Student
      </button>

      {/* ✅ Display selected student below */}
      {selectedStudent && (
        <p>
          You selected: <strong>{selectedStudent}</strong>
        </p>
      )}
    </div>
  );
}

export default App;
