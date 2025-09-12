// import (useState, useEffect) from 'react';

// const Navbar = () => {
//     const [ShowNav, SetShowNav]       = useState(true);
//     const [LastScroll, SetLastScroll] = useState(0);

//     useEffect(() => {
//         const handleScroll = () => {
//             const
//         }
//     })
// }

function Header() {
    return (
        <header className='pr-6 pl-6 pb-2 pt-2 bg-gray-700 rounded-b-full'>
            <nav className='flex justify-between items-center'>
                <div className='logo flex justify-center space-x-0.5'>
                    <img className='size-7' src='./public/portfolio.svg'></img>
                    <h1 className='pt-0.1 text-black'>han</h1>
                </div>
                <div className='space-x-6'>
                <a className='nav_selector'>About Us</a>
                <a className='nav_selector'>Projects</a>
                </div>
            </nav>
        </header>
    )
}

export default Header