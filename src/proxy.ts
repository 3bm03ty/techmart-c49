import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl
    const token = await getToken({ req: request })


    if ((pathname == "/cart" || pathname == "/allorders") && !token) {
        return NextResponse.redirect(new URL('/auth/signin', request.url))
    }

    if ((pathname == "/auth/signin" || pathname == "/auth/signup") && token) {
        return NextResponse.redirect(new URL('/products', request.url))
    }


    NextResponse.next()


}


export const config = {
    matcher: ['/cart', "/allorders", "/auth/signin", "/auth/signup"],
}