import { useState } from "react";
import emailjs from "@emailjs/browser";
import { contactData } from "../../data";
import { Icon } from "../icon/Icon";
import { FormField } from "./FormField";

const formFields = [
  { name: "name", type: "text" },
  { name: "email", type: "email" },
  { name: "subject", type: "text" },
  { name: "message", multiline: true },
];

export function ContactForm({ emailjsConfig }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: emailjsConfig.toEmail,
      };

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams,
        emailjsConfig.publicKey,
      );

      setSubmitStatus("success");

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-start gap-5">
      {formFields.map(({ name, type, multiline }) => (
        <FormField
          key={name}
          name={name}
          type={type}
          multiline={multiline}
          label={contactData.formFields[name].label}
          placeholder={contactData.formFields[name].placeholder}
          value={formData[name]}
          error={errors[name]}
          onChange={handleInputChange}
        />
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="button bg-frost text-ink hover:brightness-108 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Icon name="send" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {submitStatus === "success" && (
        <div
          role="status"
          className="w-full rounded-xl border border-positive bg-positive-tint p-4"
        >
          {contactData.sendButton.successMessage}
        </div>
      )}

      {submitStatus === "error" && (
        <div
          role="alert"
          className="w-full rounded-xl border border-danger p-4 text-danger"
        >
          {contactData.sendButton.errorMessage}
        </div>
      )}
    </form>
  );
}
