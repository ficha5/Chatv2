
const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

let history=[]

app.get("/",(req,res)=>{
res.send("Chatbot V2 backend running")
})

app.post("/chat",async(req,res)=>{

try{

const message=req.body.message

history.push("User: "+message)

const prompt = history.join("\n") + "\nBot:"

const response = await axios.post(
"https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
{
inputs:prompt
},
{
headers:{
Authorization:`Bearer ${process.env.HF_TOKEN}`
}
}
)

let reply=response.data[0].generated_text.replace(prompt,"").trim()

history.push("Bot: "+reply)

if(history.length>20){
history=history.slice(-20)
}

res.json({reply})

}catch(err){

res.json({
reply:"Error generando respuesta"
})

}

})

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
console.log("Server running")
})
