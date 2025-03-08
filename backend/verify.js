
import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
   const token = req.cookies.accessToken
   if (!token) {
      return res.status(401).json({ success: false, message: "You are not authorized to access this" })
   }
   jwt.verify(token, process.env.JWT, (err, user) => {
      if (err) {
         return res.status(401).json({ success: false, message: "Token is invalid" })
      }

      req.user = user
      next()
   })
}


export const verifyUser = (req, res, next) => {
   verifyToken(req, res, next, () => {
      if (req.user.id === req.params.id || req.user.role === 'admin') {
         next()
      } else {
         return res.status(401).json({ success: false, message: "You are not authorized!" })
      }
   })
}


export const verifyAdmin = (req, res, next) => {
   verifyToken(req, res, next, () => {
      if (req.user.role === 'admin') {
         next()
      } else {
         return res.status(401).json({ success: false, message: "You are not authorized!" })
      }
   })
} 
