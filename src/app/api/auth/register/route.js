import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { prisma } from '@/lib/prisma'
import { signToken } from '@/lib/jwt'

export async function POST(req) {
  try {
    const body = await req.json()
    const { name, email, password, role } = body

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (!['STUDENT', 'RECRUITER', 'ADMIN'].includes(role)) {
      return NextResponse.json({ error: 'Invalid role provided' }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 })
    }

    // Hash the password securely
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // Create the user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
      }
    })

    // Setup basic profile based on role
    if (role === 'STUDENT') {
      await prisma.studentProfile.create({ data: { userId: newUser.id } })
    } else if (role === 'RECRUITER') {
      await prisma.companyProfile.create({ data: { userId: newUser.id, companyName: name + " Company" } })
    }

    // Sign JWT
    const tokenPayload = { userId: newUser.id, role: newUser.role }
    const token = await signToken(tokenPayload)

    // Setup cookie
    const response = NextResponse.json({ success: true, message: 'Registration successful', role: newUser.role }, { status: 201 })
    
    response.cookies.set('jobify_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60 // 30 days
    })

    return response

  } catch (error) {
    console.error('Registration Error:', error)
    return NextResponse.json({ error: 'Registration failed. Try again.' }, { status: 500 })
  }
}
