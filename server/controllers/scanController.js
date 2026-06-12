const scanUrl = (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      success: false,
      message: "URL is required",
    });
  }

  const lower = url.toLowerCase();
  let result;

  if (
    lower.includes("login-verify") ||
    lower.includes("free-prize") ||
    lower.includes("bit.ly") ||
    lower.includes("phish") ||
    lower.includes("malware")
  ) {
    result = {
      status: "dangerous",
      risk: "high",
      message: "This URL shows signs of phishing or malicious activity. Avoid visiting.",
    };
  } else if (lower.startsWith("http://") || lower.includes("track") || lower.includes("redirect")) {
    result = {
      status: "suspicious",
      risk: "medium",
      message: "This URL has some suspicious characteristics. Proceed with caution.",
    };
  } else {
    result = {
      status: "safe",
      risk: "low",
      message: "This URL appears to be safe.",
    };
  }

  return res.status(200).json(result);
};

module.exports = { scanUrl };
