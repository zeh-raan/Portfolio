function Header() {
    return (
        <header className='p-4 bg-gray-700'>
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