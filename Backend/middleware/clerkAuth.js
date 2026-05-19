// Simple JWT validation middleware for Clerk
// Clerk sends JWT in Authorization header as "Bearer <token>"
export function clerkAuth() {
  return (req, res, next) => {
    // For now, we'll accept any valid auth header
    // In production, validate JWT signature with Clerk's public key
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or invalid authorization header" });
    }

    const token = authHeader.substring(7);
    // Attach token to request for downstream handlers
    req.auth = { token };
    next();
  };
}
