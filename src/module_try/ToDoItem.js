import React from 'react';

const ToDoItem = ({toDo , onDelete}) => {
	return (
		<li>
			 {toDo.text}
			 <button onClick={() => onDelete(toDo.id)}>Supprimer</button>
		</li>
	);
};

export default ToDoItem;