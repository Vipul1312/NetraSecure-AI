const submitContact = (req, res) => {
  const { fullName, email, subject, message } = req.body;

  if (!fullName || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  console.log("New Contact Submission:");
  console.log({ fullName, email, subject, message });

  return res.status(200).json({
    success: true,
    message: "Thank you for reaching out. Our team will contact you soon.",
  });
};

module.exports = { submitContact };
