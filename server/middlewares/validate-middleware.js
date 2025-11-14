
const validate = (schema) => async (req, res, next) => {
    try {
        const parsebody = await schema.parseAsync(req.body);
        req.body = parsebody;
        next();
    } catch (err) {
        // console.log(err);
        const status= 422
        const message = "fill the form properly "
        const extraDetails =  err.issues?.[0]?.message || "Validation error";
        console.log(message);
        // res.status(400).json({ msg: message });

        const error = {
           extraDetails, message,status
        }
       console.log(error)
        next(error)
    }
};

module.exports = validate;
