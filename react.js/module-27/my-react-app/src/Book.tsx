export default function Book({ name, author }: { name: string; author: string }) {
  return (
    <>
    <div className="book">
      <p>Book Name: {name}</p>
      <p>Author: {author}</p>
    </div>
    </>
  )
}