const chatReply = (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      success: false,
      message: "Message is required",
    });
  }

  const text = message.toLowerCase();
  let reply;

  if (text.includes("password")) {
    reply = "Use strong, unique passwords with a mix of letters, numbers, and symbols. A password manager helps you store them safely.";
  } else if (text.includes("2fa") || text.includes("two factor") || text.includes("authentication")) {
    reply = "Always enable two-factor authentication. It adds a strong extra layer of security to your accounts.";
  } else if (text.includes("phishing") || text.includes("scam")) {
    reply = "Never click suspicious links. Verify the sender, check the URL carefully, and avoid sharing personal details.";
  } else if (text.includes("safe") || text.includes("secure")) {
    reply = "Stay safe online by using strong passwords, enabling 2FA, updating your software, and avoiding unknown links.";
  } else if (text.includes("hi") || text.includes("hello")) {
    reply = "Hello! I am the NetraSecure AI assistant. Ask me anything about cybersecurity.";
  } else {
    reply = "I recommend using strong passwords, enabling two-factor authentication, and staying alert to suspicious links.";
  }

  return res.status(200).json({ reply });
};

module.exports = { chatReply };
