import jwt from 'jsonwebtoken';

const socketAuth = (socket, next) => {
    const tokenHeader = socket.handshake.headers.cookie||"";

    const token = tokenHeader.split(';').find((item)=> item.trim().startsWith('token='))?.split('=')[1];
    if (!token) {
        return next(new Error("Authentication error"));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next(new Error("Authentication error"));
        }

        socket.user = decoded;
        next();
    });
};

export default socketAuth;