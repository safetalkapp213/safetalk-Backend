import nodemailer from "nodemailer";

const sendEmailTemplate = async (receiverEmail, subjectTitle, emailBody) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.MAIL_SERVER,
      pass: process.env.APP_PASSWORD,
    },
  });
  // send mail with defined transport object
  const info = await transporter.sendMail({
    from: `"Safetalk" ${process.env.MAIL_SERVER}`, // sender address
    to: `${receiverEmail}`, // list of receivers
    subject: `${subjectTitle}`, // Subject line
    // text: "Hello world?", // plain text body
    html: `${emailBody}`, // html body
  });
  console.log(info);
};
export default sendEmailTemplate;
