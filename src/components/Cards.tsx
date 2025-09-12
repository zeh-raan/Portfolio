const LiftAnimation = 'transform translate-y-4 opacity-0 transition-all ease-out group-hover:translate-y-0 group-hover:opacity-100'

const ViewIcon = ({className}: {className?: string}) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="white" className={className}>
            <path stroke-linecap="round" stroke-linejoin="round" d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>          
    )
}

const CardData = [
    {title: 'Hiking.mu',             description: 'A full-stack websites showcasing top mountains for hiking.'},
    {title: 'HikeIt',                description: 'A social media for hikers on CLI only.'},
    {title: '(Coming soon) Terabit', description: 'A 2-D pixel graphic adventure game.'}
];

const CardContainer = ({title, description}: {title:string; description:string}) => {
    return (
        <div className='group w-60 h-28 bg-gradient-to-tr from-sky-400 via-indigo-600 to-gray-50 text-black rounded-4xl p-2 hover:scale-105 active:scale-105 hover:h-40 active:h-40 duration-500 ease-out'>
            <div className='flex justify-center items-center w-full p-4'>
                <div className='bg-black w-48 h-10 rounded-4xl absolute z-0'></div>
                <ViewIcon className={`w-5 h-5 relative z-10 ${LiftAnimation} duration-500`} />
            </div>
            <div className='text-center'>
                <h3>{title}</h3>
                <p className= {`${LiftAnimation} duration-100`}>{description}</p>
            </div>
        </div>
    )
}

function Cards() {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-16'>
            {CardData.map((card, index) => {
                return (
                    <CardContainer key={index} title={card.title} description={card.description} />
                )
            })}
        </div>
    )
}

export default Cards