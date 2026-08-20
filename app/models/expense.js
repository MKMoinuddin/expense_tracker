import mongoose from "mongoose";
import { unpatchedSetImmediate } from "next/dist/server/node-environment-extensions/fast-set-immediate.external";
const{Schema,model}=mongoose
const ExpenseSchema=new mongoose.Schema({
    userId:String,
    title:String,
    amount:String,
    category:String,
    description:String,
    date:Date,
    createdAt:{type:Date,default:Date.now},
})

export default mongoose.models.expense||model("expense",ExpenseSchema)