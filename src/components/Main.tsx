function Main() {
    return (
        <main className='p-4'>
            {/* HERO */}
            <h1 className='text-4xl md:text-6xl font-bold'>Welcome to my PORTFOLIO!</h1>
            <div className='flex justify-center space-x-3'>
                <h3 className='text-lg md:text-2xl'>My Journey to become a Full Stack Developer</h3>
                <button className='bg-zinc-600 border-2 border-indigo-500 rounded-2xl font-bold text-sm p-1'>View Projects</button>
            </div>
            {/* ABOUT US */}
            <div className='bg-sky-950 border-t-5 rounded-b-3xl m-3 p-4'>
                <h2 className='text-2xl max-w-3xl mx-aut p-2'>About me</h2>
                <p>Its time to lock in and learn. Hello World, my name is Khan and I will become a full stack developer,
                    this is my journey and hopefully my projects will inspire confidence in you also. Its time to stop being a Robin and be BATMAN.
                </p>
            </div>
            {/* PROJECTS */}
            <div>
                <h2>Projects</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <div>
                        <p>Go</p>
                        <p>Learning Golang, a back-end specific compiler focused on efficiency.</p>
                        <button className=''>View</button>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main