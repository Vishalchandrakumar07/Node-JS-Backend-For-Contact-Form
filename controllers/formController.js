export const submitForm = (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  console.log("Form submission:", { name, email, message });

  return res.status(200).json({ message: "Form submitted successfully" });
};
