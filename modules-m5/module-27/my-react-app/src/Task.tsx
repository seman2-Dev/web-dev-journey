interface TaskProps {
  name: string;
  isDone?: boolean;
}

// export default function Task({ name, isDone }: TaskProps) {
//   return (
//     <div className="task">
//       <p>Pending: {name}</p>
//       <p>Checklist: {isDone ? 'Done' : 'Not done'}</p>
//     </div>
//   );
// }

export default function Task({ name, isDone = false }: TaskProps) {
    return isDone === true ? <li>Complete: {name}</li> : <li>Pending: {name}</li>
    // return isDone === false && <li>Hurray up: {name}</li>
    // return isDone === flase || <li>Done up: {name}</li>
}

// export default function Task({ name, isDone }: TaskProps) {
//     let List;
//         if (isDone) {
//             List = <li>Complete: {name}</li>
//         } else {
//             <li>Pending: {name}</li>
//         }
//         return List;
// }