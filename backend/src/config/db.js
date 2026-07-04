import mongoose from "mongoose";

const ConnectDB = async () => {
    try {
        const conn = await mongoose.connect(`${process.env.MONGO_URL}`)
        console.log(`Database Connected Successfully: ${conn.connection.host} `)
    } catch (error) {
        console.log(`Error connecting database: `,error)
        process.exit(1)
    }
}

export {ConnectDB}