import { Link } from "react-router"

export default function NavBar({ user }) {

    const isLoggedIn = user.username;

    return (
        <ul>
            <div>
                {isLoggedIn && 'Welcome ' + user.username + '!'}
            </div>
            {isLoggedIn &&
                <li>
                    <Link to="/">Home</Link>
                </li>
            }
            {/* if there is no username, we are not logged in  */}
            {!isLoggedIn &&
                <>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                </>
            }
        </ul>
    )
}