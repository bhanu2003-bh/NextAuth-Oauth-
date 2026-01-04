import {getServerSession} from 'next-auth'
export default async function Home() {
  const session = await getServerSession();


  return (
     <div>
      {session && <h2>You are Signin</h2>}
      {!session && <h2>You are logout</h2>}
      {JSON.stringify(session)}
     </div>
  );
}

