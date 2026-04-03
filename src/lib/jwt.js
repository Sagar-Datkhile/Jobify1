import { SignJWT, jwtVerify } from 'jose'

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET || 'super-secret-default-key-jobify-2026'
  return new TextEncoder().encode(secret)
}

/**
 * Sign and generate a JSON Web Token
 * @param {Object} payload 
 * @param {string} expiresIn 
 * @returns {Promise<string>}
 */
export async function signToken(payload, expiresIn = '30d') {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getJwtSecretKey())
}

/**
 * Verify a JSON Web Token
 * @param {string} token 
 * @returns {Promise<Object>}
 */
export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey())
    return payload
  } catch (error) {
    return null
  }
}
