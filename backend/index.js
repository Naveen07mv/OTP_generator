const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
app.get('/',(req,res)=>{
    res.send('OTP Backend is Running!')
})

let generatedOtp = ''
let otpExpiry = 0

app.post('/generate-otp',(req,res)=>{
    generatedOtp = Math.floor(100000+Math.random()*900000).toString()
    otpExpiry = Date.now()+60000

    console.log('Generated OTP:',generatedOtp)

    res.json({
        message:'OTP generated successfully',
        otp:generatedOtp
    })
})

app.post('/verify-otp',(req,res)=>{
    const {otp} = req.body

    if(Date.now()>otpExpiry){
        return res.status(400).json({
            message:'OTP expired. Generate a new OTP.'
        })
    }

    if(otp===generatedOtp && generatedOtp!==''){
        generatedOtp = ''

        return res.json({
            message:'OTP verified successfully!'
        })
    }

    res.status(400).json({
        message:'Invalid OTP. Try again!'
    })
})

app.listen(5000,()=>{
    console.log('Server running on port 5000')
})