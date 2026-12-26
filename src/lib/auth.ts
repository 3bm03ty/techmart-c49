import { authService } from "@/services/authService"
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: "Email", type: "email", placeholder: "your-email@example.com", value: "ahmed504@gmail.com" },
                password: { label: "Password", type: "password", placeholder: "*******", value: "Ahmed@123" }
            },
            async authorize(credentials) {


                if (credentials) {
                    const user = await authService.signIn(credentials.email, credentials.password)
                        .then((response) => {
                            return {
                                ...response.user,
                                token: response.token,
                                id: response.user.email
                            }
                        }).catch(() => {
                            return null;
                        })


                    return user
                }


                return null
            }
        })
    ],
    pages: {
        signIn: "/auth/signin"
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.token = user.token;
            }

            return token;
        },
        async session({ session, token }) {
            session.user.role = token.role;
            session.user.token = token.token;

            return session;
        },
    },
    secret: process.env.AUTH_SECRET
}
