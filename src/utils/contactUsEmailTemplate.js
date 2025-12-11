export function generateContactEmailTemplate(email, username, message) {
  const htmlTemplate = `
  <!DOCTYPE html>
  <html>
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>LearnChain Contact Message</title>
      <style>
          body {
              font-family: Inter 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background-color: #f8f9fa;
              margin: 0;
              padding: 0;
              color: #333;
              line-height: 1.6;
          }
          .container {
              max-width: 600px;
              margin: 30px auto;
              padding: 30px;
              background: #ffffff;
              border-radius: 10px;
              box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          }
          .header {
              background-color: #008080; /* LearnChain primary color */
              color: #ffffff;
              text-align: center;
              padding: 20px 0;
              border-radius: 8px 8px 0 0;
              margin-bottom: 25px;
              font-size: 24px;
              font-weight: 600;
          }
          .content {
              padding: 0 20px 20px;
          }
          .content p {
              margin-bottom: 15px;
          }
          .footer {
              text-align: center;
              padding: 20px 0;
              font-size: 14px;
              color: #777;
              border-top: 1px solid #eee;
          }
          .highlight {
              color: #008080; /* LearnChain primary color */
              font-weight: 600;
          }
          .icon {
              margin-right: 8px;
              color: #008080; /* LearnChain primary color */
          }
          .message-box{
              border: 1px solid #ddd;
              padding: 15px;
              border-radius: 5px;
              background-color: #f9f9f9;
          }
      </style>
  </head>
  <body>
      <div class="container">
          <div class="header">
              📚 LearnChain Contact Message
          </div>
          <div class="content">
              <p><span class="icon">📧</span> <strong>Email:</strong> <span class="highlight">${email}</span></p>
              <p><span class="icon">👤</span> <strong>Full Name:</strong> <span class="highlight">${username}</span></p>
              <p><strong>Message:</strong></p>
              <div class="message-box">
                 <p> ${message}</p>
              </div>
  
          </div>
          <div class="footer">
              &copy; ${new Date().getFullYear()} LearnChain | Empowering Education Through Blockchain
          </div>
      </div>
  </body>
  </html>

    `;

  return htmlTemplate;
}
