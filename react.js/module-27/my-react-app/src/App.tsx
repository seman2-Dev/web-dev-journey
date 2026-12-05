import heroImg from './assets/hero.png'
import './App.css'
// import Todo from './Todo'
// import Task from './Task'
import Book from './Book'
import UserCard from './UserCard'
import Users from './Users'

function App() {

// const Books = [
//   {name: 'The Great Gatsby', author: 'F. Scott Fitzgerald'},
//   {name: 'To Kill a Mockingbird', author: 'Harper Lee'},
//   {name: '1984', author: 'George Orwell'},
//   {name: 'Pride and Prejudice', author: 'Jane Austen'},
//   {name: 'The Catcher in the Rye', author: 'J.D. Salinger'},
// ]

  return (
    <>
    <div><img src={heroImg} alt="Hero" /></div>

    <Users></Users>

{/* {
  Books.map((book, index) => (
    <Book key={index} name={book.name} author={book.author}></Book>
  ))
}
    <Book name={Books[0].name} author={Books[0].author}></Book> */}

    {/* <ul>
      <Task name="Practice Coding" isDone={false}></Task>
      <Task name="Finish Modules" isDone={true}></Task>
      <Task name="Complete Assignment" isDone={false}></Task>
      <Task name="Charging Mobile" isDone={false}></Task>
    </ul> */}



    {/* <div style={{color: '#f82702', fontSize: '30px', fontWeight: 'bold', textAlign: 'center', margin: '20px 0'}}>
      <h1>Halaliat Shop</h1>
    </div> */}

    {/* <Todo task="Practice Coding" time="6:30 am"></Todo>
    <Todo task="Take shower" time="11:30 am"></Todo>
    <Todo task="Go for a walk" time="4:00 pm"></Todo> */}

    {/* <Student/>
    <Student/>
    <Student/> */}
    {/* <Gadgets/> */}
    {/* <Developer language="JavaScript" experience="5 years"></Developer>
    <Developer language="Python" experience="8 years"></Developer> */}
    </>
  )
}




// function Student() {
//   return (
//     <>
//     <div className="student">
//       <p>Student:</p>
//       <p>Grade:</p>
//       <p>Age:</p>
//     </div>
//     </>
//   )
// }

// function Developer(props) {
//   return (
//     <>
//     <div className="developer">
//       <p>Language: {props.language}</p>
//       <p>Experience: {props.experience}</p>
//     </div>
//     </>
//   )
// }

// function Gadgets() {
//   const gadgetStyle = {
//     border: '1px solid #f82702',
//     padding: '10px',
//     borderRadius: '5px',
//     margin: '5px',
//   }

//   const laptopPrice = 53000;
//   return (
//   <>
//   <div style={gadgetStyle}>
//     <p>Desktop {laptopPrice + 10000}</p>
//     <p>Laptop {laptopPrice}</p>
//     <p>Smartphone</p>
//   </div>
//   </>)
// }

export default App
