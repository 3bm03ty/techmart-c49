import { NextResponse } from "next/server"


// prisma


const users = [
    {
        name: "Ahemd",
        email: "ahmed@gmail.com"
    },
    {
        name: "Ali",
        email: "ali@gmail"
    }
]

export function GET() {

    
    return NextResponse.json({
        message: "Success",
        data: {
            users
        }
    })
}


export async function POST(req: Request) {

    const body = await req.json()

    users.push(body)


    return NextResponse.json({
        message: "User added successfully",
        data: {
            users
        }
    }, {
        status: 201
    })
}