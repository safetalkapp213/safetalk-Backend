import nodemailer from "nodemailer";

export const sendEmail = async (receiverEmail, subjectTitle, emailBody) => {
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
    from: `"Scoutmate ⚽️" ${process.env.MAIL_SERVER}`, // sender address
    to: `${receiverEmail}`, // list of receivers
    subject: `${subjectTitle}`, // Subject line
    // text: "Hello world?", // plain text body
    html: `${emailBody}`, // html body
  });
  console.log(info);
};

/**
 * send email from no_reply@scoutmate.pro to user such as:
 * ===> otp
 * ===> waitlist
 */
export const handleNoReplyEmail = async (
  receiverEmail,
  subjectTitle,
  emailBody
) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.NO_REPLY_EMAIL_SERVER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  // send mail with defined transport object
  const info = await transporter.sendMail({
    from: `"LearnChain by Open Horizon Innovations" ${process.env.NO_REPLY_EMAIL_SERVER}`, // sender address
    to: `${receiverEmail}`, // list of receivers
    subject: `${subjectTitle}`, // Subject line
    // text: "Hello world?", // plain text body
    html: `${emailBody}`, // html body
  });
  console.log(info);
};

export const handleSupportEmail = async (
  receiverEmail,
  subjectTitle,
  emailBody
) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true, // use true for port 465
      auth: {
        user: process.env.SUPPORT_EMAIL_SERVER,
        pass: process.env.EMAIL_PASSWORD, // use app password for gmail and email password for others
      },
    });
    // send mail with defined transport object
    const info = await transporter.sendMail({
      from: `"LearnChain by Open Horizon Innovations" ${process.env.SUPPORT_EMAIL_SERVER}`, // sender address
      to: `${receiverEmail}`, // list of receivers
      subject: `${subjectTitle}`, // Subject line
      // text: "Hello world?", // plain text body
      html: `${emailBody}`, // html body
    });
    console.log(info);
  } catch (error) {
    console.log("handleSupportEmail ===> ", error.message);
    return { error: error.message };
  }
};
