import jwt from "jsonwebtoken";

function unauthorized(res) {
  return res.status(401).json({ error: { message: "Unauthorized" } });
}

export function auth(req, res, next) {
  const header = req.headers.authorization;

  if (typeof header !== "string" || !header.startsWith("Bearer ")) {
    return unauthorized(res);
  }

  const token = header.slice("Bearer ".length).trim();

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    req.user = { id: payload.sub };
    next();
  } catch {
    return unauthorized(res);
  }
}