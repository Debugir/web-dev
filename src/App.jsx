import { useState, useEffect } from 'react';
import './App.css';
import ToDoForm from "./AddTask";
import ToDo from "./Task";
import axios from 'axios';

const STORAGE_KEY = 'space-tasks-data';

function App() {
  const [counrtStats, setcounrtStats] = useState('Пожалуйста, подождите...');
  const [coordlng, setcoordlng] = useState(null);
  const [coordlat, setcoordlat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await axios.get('https://api.wheretheiss.at/v1/satellites/25544');
		setcoordlat(`${parseFloat(res.data.latitude).toFixed(2)}`);
		setcoordlng(`${parseFloat(res.data.longitude).toFixed(2)}`);
		const counrty = await axios.get('http://api.geonames.org/findNearbyPlaceNameJSON?lat=${coordlat}&lng=${coordlng}&username=azarovich220');
        setcounrtStats(`${counrty.data.geonames[0].countryName}`);
      } catch (err) {}

      setLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setTodos(parsed);
      } catch (e) {
        setTodos([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTask = (text) => {
    if (text.trim()) {
      const newTask = {
        id: Math.random().toString(36).substr(2, 9),
        task: text,
        complete: false
      };
      setTodos([...todos, newTask]);
    }
  };

  const removeTask = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, complete: !t.complete } : t
      )
    );
  };

  return (
    <div className="App">
        
          <div className="widget orbitwidget">
            <h3>Координаты МКС на сейчас:</h3>
            <p>Широта:{coordlat} , Долгота:{coordlng}</p>
          </div>
		 
        <div className='widget countrywidget'>
          <h3>МКС пролетает над этой страной:</h3>
		<p>{counrtStats}</p>
        </div>
      
      <header>
        <h1>Задачи для МКС: {todos.length}</h1>
      </header>
      <ToDoForm addTask={addTask} />
      {todos.map((todo) => (
        <ToDo
          todo={todo}
          key={todo.id}
          toggleTask={handleToggle}
          removeTask={removeTask}
        />
      ))}
    </div>
  );
}

export default App;