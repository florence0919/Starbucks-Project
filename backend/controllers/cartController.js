const nodemailer = require("nodemailer");

exports.sendMail = async (req, res) => {
   const { items, total,title } = req.body;

   

  try {
     console.log(req.body);
  console.log("Items:", items);
  console.log("Total:", total);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: `"Example Team" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER, // or email if needed
      replyTo: "laksamflorence19@gmail.com",
      subject: "Message",
      text: "Hello world?",
      html: `
        <h3>New Message</h3>
        <p><b>Title:</b> ${title}</p>
        <p><b>Price:</b> ${total}</p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Email not sent",
    });
  }
};