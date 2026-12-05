import {use} from 'react'

function Users({ userDataPromise }: { userDataPromise: Promise<any> }) {
    const users = use(userDataPromise);
    console.log(users);
  return (
    <div>
      <h1>Users</h1>
    </div>
  )
}

export default Users;







/*
 * 1. data source || JSON
 * 2. JSON.stringify()
 * JSON.parse()
 * 3. localStorage.setItem()
 * localStorage.getItem()
 * 4. useEffect()
 * 5. useState()
 * 6. useEffect(() => {}, [])
 * 7. useEffect(() => {}, [count])
 * 8. useEffect(() => {
 *      localStorage.setItem('count', JSON.stringify(count))
 *    }, [count])
 * 9. useEffect(() => {
 *      const storedCount = localStorage.getItem('count')
 *      if (storedCount) {
 *          setCount(JSON.parse(storedCount))
 *      }
 *    }, [])
 */

/*
//callback function
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })

// async await
async function loadData() {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        return data;
}


const loadData2 = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

loadData();
loadData2();
*/