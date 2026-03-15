const mongoose = require('mongoose')

export const connectDB = async()=> {
  try {
    mongoose.connect(process.env.DATABASE_URL,{
    dbName: "restaurant_pos_system"
  })
  console.log("MongooseDB connected successfully!!")
  } catch (error) {
    console.log(error)
  }
}