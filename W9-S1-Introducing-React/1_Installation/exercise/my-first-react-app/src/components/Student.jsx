function Student({ name, age, onClickStudent }) {
  return (
    <li>
      {name} - Age: {age} {age > 21 && "(Mature Student)"}
      <button
        onClick={() => onClickStudent(name)}
        style={{ marginLeft: "10px" }}
      >
        Select
      </button>
    </li>
  );
}

export default Student;
