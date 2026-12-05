import Logo from "../assets/vite.svg";


const Nav = () => {
    return (
        <nav className="bg-red-200">
            <div className="container mx-auto flex justify-between">
                 <img src="Logo" alt="" />
            <ul>
                <li>Home</li>
                <li>Fixture</li>
                <li>Players</li>
                <li>Schedule</li>
            </ul>
            </div>
           
        </nav>
    );
};

export default Nav;