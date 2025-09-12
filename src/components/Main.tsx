import Cards from './Cards'

function Main() {
    return (
        <main className='p-4'>
            {/* HERO */}
            <h1 className='text-lg sm:text-7xl font-bold'>Welcome to my PORTFOLIO!</h1>
            <div className='flex flex-col sm:flex-row sm:space-x-3 m-2 sm:mt-9'>
                <h3 className='text-xs sm:text-4xl'>My Journey to become a Full Stack Developer</h3>
                <button className='bg-indigo-600 text-white dark:bg-indigo-400 dark:text-gray-900 rounded-2xl font-bold text-xs p-2 m-2 sm:m-0 sm:px-9'>View Projects</button>
            </div>
            {/* ABOUT US */}
            <div className='bg-gray-800 rounded-lg ring shadow-xl ring-gray-900/5 m-5 sm:m-5 p-6 sm:flex sm:space-x-8'>
                <h2 className='text-3xl sm:text-5xl font-bold pb-2 sm:whitespace-nowrap'>About me</h2>
                <p className='text-gray-400 animate-pulse'>Its time to lock in and learn. Hello World, my name is Khan and I will become a full stack developer,
                    this is my journey and hopefully my projects will inspire confidence in you also. Its time to stop being a Robin and be BATMAN.
                </p>
            </div>
            {/* PROJECTS */}
            <div>
                <h2 className='font-bold text-3xl sm:text-5xl pb-4 sm:p-8'>Projects</h2>
                <div className='flex flex-col sm:flex-row space-y-4 sm:space-x-4 items-center sm:justify-center'>
                    <Cards />
                </div>
            </div>
        </main>
    )
}

export default Main