import React , {useState} from 'react';
import ToDoItem from './ToDoItem';

const ToDoList = () => {
  const [list, setList] = useState([]);
  const [item, setItem] = useState('');

  const addItem = () => {
    const value = item.trim();
    if (!value) 
    {
      setItem ('');
      return;
    }  
    setList(prev => [...prev, { id: crypto.randomUUID(), text: value , done: false , createdAt: Date.now()}]);
    setItem('');
  };

  const deleteItem = (id) => {
    setList(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleItem = (id) => {
    setList(prev => prev.map(t => t.id === id ? {...t , done: !t.done} : t)); 
  };  

  return (
    <div>
      <div>
        <h2>Liste des taches </h2>
        <input
          value={item}
          onChange={e => setItem(e.target.value)}
          placeholder="new item"
        />
        <button onClick={addItem}>Ajouter</button>
      </div>
      <ul>
        {
          list.filter(todo => todo.text.trim().length > 0)
             .map(item => (<ToDoItem key={item.id} toDo={item} onDelete={deleteItem} />
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;