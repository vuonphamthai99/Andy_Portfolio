import { useState } from "react";
import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import emailjs from "emailjs-com";
import { cn } from "@/lib/utils";

export const ContactSection = () => {
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState(null); // simple toast system

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500); // auto-hide after 3.5s
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      showToast("✅ Message sent successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      showToast("❌ Failed to send message. Please try again.", "error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            "fixed top-6 right-6 px-5 py-3 rounded-lg shadow-md text-white text-sm font-medium animate-slide-in z-50",
            toast.type === "error" ? "bg-red-500" : "bg-green-500"
          )}
        >
          {toast.message}
        </div>
      )}

      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or just want to say hello? Feel free to reach
          out! I'm always open to discussing new opportunities, collaborations,
          or simply connecting with fellow developers and tech enthusiasts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a
                    href="mailto:vuonphamthai99@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    vuonphamthai99@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Phone Number</h4>
                  <a
                    href="tel:+84369006523"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    0369006523
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <span className="text-muted-foreground">
                    Ho Chi Minh City, Vietnam
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4 justify-center">
                <a
                  href="https://www.linkedin.com/in/pham-thai-1b878a275/"
                  target="_blank"
                >
                  <Linkedin />
                </a>
                <a href="https://github.com/vuonphamthai99" target="_blank">
                  <Github />
                </a>
                <a
                  href="https://www.facebook.com/vuonpham.thai.9/"
                  target="_blank"
                >
                  <Facebook />
                </a>
                <a href="https://www.behance.net/vnphmthi1" target="_blank">
                  <i className="bi bi-behance text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side (Form) */}
          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 ring-primary"
                  placeholder="Andy Thai..."
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 ring-primary"
                  placeholder="johndoe@gmail.com..."
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 ring-primary resize-none h-32"
                  placeholder="Hello, I would like to..."
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2 transition-opacity",
                  isSending && "opacity-70 cursor-not-allowed"
                )}
              >
                {isSending ? "Sending..." : "Send Message"}
                <Send size={16} className={isSending ? "animate-spin" : ""} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
