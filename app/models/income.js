import mongoose from "mongoose";
import { unpatchedSetImmediate } from "next/dist/server/node-environment-extensions/fast-set-immediate.external";
const { Schema, model } = mongoose
const IncomeSchema = new mongoose.Schema({

    userId:String,
    source:String,
    amount:String,
    date:Date

})

export default mongoose.models.income||model("income",IncomeSchema)