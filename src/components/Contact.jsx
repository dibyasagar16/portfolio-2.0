import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
    const form = useRef();

    const [status, setStatus] = useState("");

    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        setLoading(true);

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            .then(() => {
                setStatus("success");
                form.current.reset();
                setLoading(false);
                setTimeout(() => {
                    setStatus("");
                }, 5000);
            })
            .catch((error) => {
                setStatus("error");
                setLoading(false);
                setTimeout(() => {
                    setStatus("");
                }, 5000);
            });
    };

    return (
        <section
            id="contact"
            className="bg-black pt-28 pb-10 px-6"
        >
            <div className="max-w-3xl mx-auto">

                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-white">
                        Contact Me
                    </h2>

                    <p className="text-zinc-400 mt-4">
                        Let's build something together
                    </p>
                </div>


                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-2xl
          p-8
          space-y-6
          "
                >

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="
            w-full
            p-4
            rounded-xl
            bg-zinc-900
            border
            border-zinc-700
            text-white
            "
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="
            w-full
            p-4
            rounded-xl
            bg-zinc-900
            border
            border-zinc-700
            text-white
            "
                    />

                    <textarea
                        rows="6"
                        name="message"
                        placeholder="Your Message"
                        required
                        className="
            w-full
            p-4
            rounded-xl
            bg-zinc-900
            border
            border-zinc-700
            text-white
            resize-none
            "
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="
  w-full
  py-4
  rounded-xl
  bg-purple-600
  hover:bg-purple-500
  text-white
  font-semibold
  transition
  disabled:opacity-50
  cursor-none
  cursor-target
  "
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>

                </form>
            </div>
            {(status === "success" || status === "error") && (
                <div
                    className="
        fixed
        top-24
        right-6
        z-[9999]
        transition-all
        duration-500
        translate-x-0
        opacity-100
        "
                >
                    <div
                        className={`
      min-w-[320px]
      rounded-xl
      border
      px-5
      py-4
      shadow-xl
      backdrop-blur-md

      ${status === "success"
                                ? "bg-green-500/10 border-green-500/30 text-green-400"
                                : "bg-red-500/10 border-red-500/30 text-red-400"
                            }
    `}
                    >
                        <div className="flex items-center gap-3">

                            <span className="text-xl">
                                {status === "success" ? "✓" : "✕"}
                            </span>

                            <div>
                                <p className="font-semibold">
                                    {status === "success"
                                        ? "Message Sent"
                                        : "Something Went Wrong"}
                                </p>

                                <p className="text-sm opacity-80">
                                    {status === "success"
                                        ? "I'll get back to you soon."
                                        : "Please try again later."}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>)}
        </section>
    );
}