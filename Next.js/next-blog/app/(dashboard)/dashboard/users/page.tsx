import Link from 'next/link'
const page = () => {
  return (
    <div>
      <h2 className='ml-20'>Dashboard Users</h2>
      <ul className='ml-30'>
        <li><Link href="/dashboard/users/1">User 1 </Link></li>
        <li><Link href="/dashboard/users/2">User 2 </Link></li>
        <li><Link href="/dashboard/users/3">User 3 </Link></li>
        <li><Link href="/dashboard/users/4">User 4 </Link></li>
      </ul>
    </div>
  )
}

export default page
