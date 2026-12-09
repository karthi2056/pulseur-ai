const validateSchema = (req, res, next) => {
    const { name, email, department, password } = req.body;
    const age = Number(req.body.age);

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (
        !name.trim() ||
        !email.trim() ||
        !department.trim() ||
        password.length < 8 ||
        !Number.isFinite(age) ||
        age < 18 ||
        age > 50
    ) {
        return res.status(400).json({
            success: false,
            message: "Enter valid details. Password must contain at least 8 characters."
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    req.body.age = age;
    next();
};

export default validateSchema;