export default ()=>({
    app:{port:process.env.APP_PORT || 3000,},
    db:{url:process.env.MONGODB_URL},
    jwt:{
        accessKey:process.env.JWT_ACCESS_SECRET,
        refreshKey:process.env.JWT_REFRESH_KEY,
    },
    nodeMailer:{
        email:process.env.NODE_MAILER_EMAIL,
        password:process.env.NODE_MAILER_PASSWORD,
    },
    mailJet:{
        email:process.env.MAILJET_FROM_EMAIL,
        password:process.env.MAILJET_API_SECRET,
        api:process.env.MAILJET_API_KEY,
    }
})