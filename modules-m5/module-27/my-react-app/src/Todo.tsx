// function Todo(props) {
//     return <li>{props.task} at {props.time}</li>
// }

interface TodoProps {
  task: string;
  time: string;
}

function Todo({task, time}: TodoProps) {
  return (
    <>
    <div className="todo">
      <p>Task: {task} at: {time}</p>
    </div>
    </>
  )
}

// // function Todo({task, time}: {task: string, time: string}) {
//     return (
//     <>
//     <div className="todo">
//       <p>Task: {task} at: {time}</p>
//     </div>
//     </>
//   )
// }


export default Todo;

