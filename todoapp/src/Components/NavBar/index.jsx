import logo from '../../assets/892171.jpg'
export const NavBar=()=>{
    return (
        <header className='flex align-bottom border-b-2 border-gray-200 shadow ' >
            <div>
                <img className='w-12 h-12' src={logo} />
            </div>
            <div className='p-2 font-bold text-2xl h-full text-blue-800'>Notes</div>
        </header>
    )
}