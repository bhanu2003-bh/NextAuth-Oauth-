import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers :[
         CredentialsProvider({
            name : 'Email',
           credentials : {
            'username' : {label : "Enter Username" , placeholder : "xyz23@gmail.com",type:"text"},
            'password' : {label : "Enter Password",type:"password"}
           },
           async authorize(credentials, req) {
            const username = credentials?.username;
            const password = credentials?.password;
             console.log("username",username);
             console.log("password",password);
            // db operation
             const response = {
                'name' : "Bhanu Pratap Sharma"
             }

             if(response) return response;
             return null;

           }
         })
    ],
    secret : process.env.NEXTAUTH_SECRET
})

export { handler as GET, handler as POST }