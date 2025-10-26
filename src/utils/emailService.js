// Using emailjs-com (client-side). Replace service/template/user IDs with your own from EmailJS.
import emailjs from "emailjs-com";

export function sendContactMail({ name, email, message }) {
  const SERVICE_ID = "your_service_id";
  const TEMPLATE_ID = "your_template_id";
  const USER_ID = "your_user_id";

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { from_name: name, from_email: email, message },
    USER_ID
  );
}
