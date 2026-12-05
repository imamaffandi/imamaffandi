import { Link } from 'react-router-dom'

const NotFound = () => (
    <main className='flex min-h-svh flex-col items-start justify-center gap-6 bg-light px-5 text-dark md:px-10'>
        <p className='font-text text-xs text-dark/60'>404</p>
        <h1 className='font-display text-6xl leading-none tracking-tight md:text-8xl'>Page not found.</h1>
        <Link to='/' className='font-text text-sm underline underline-offset-4 hover:opacity-75'>
            Back to the projects →
        </Link>
    </main>
)

export default NotFound
