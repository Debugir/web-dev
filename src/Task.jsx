const ToDo = ({ todo, toggleTask, removeTask }) => {
  return (
    <div key={todo.id + todo.key} className="orbittodos">
      <div
        onClick={() => toggleTask(todo.id)}
        className={todo.complete ? "orbittext orbitstrike" : "orbittext"}
		
      >
        {todo.task}
      </div>
      <div className="orbitdelete" onClick={() => removeTask(todo.id)}>
        [X]
      </div>
    </div>
  );
};

export default ToDo;