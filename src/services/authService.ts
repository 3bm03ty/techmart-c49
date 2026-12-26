

type SignInResponse = {
    message: string;
    user: {
        name: string;
        email: string;
        role: string;
    },
    token: string
}



class AuthService {
    #baseuRL = process.env.NEXT_PUBLIC_BASE_URL;



    async signIn(email: string, password: string): Promise<SignInResponse> {
        const response = await fetch(this.#baseuRL + "/api/v1/auth/signin", {
            method: "post",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        })

        const signInResponse = await response.json()
        return signInResponse
    }
}




export const authService = new AuthService()