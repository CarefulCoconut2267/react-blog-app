import { useState } from 'react'

export default function ContactPage() {
    const [formInput, setFormInput] = useState({
        name: '',
        email: '',
        message: '',
    });

    return (
        <main className="mx-auto my-8 w-full max-w-3xl px-4 pb-8">
            <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
                <h1 className="mb-6 text-3xl font-bold">Contact</h1>

                <form
                    aria-label="Contact form"
                    className="flex flex-col gap-5"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <label htmlFor="contact-name" className="flex flex-col gap-2 font-medium">
                        Name
                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            value={formInput.name}
                            onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                            className="w-full rounded-md border border-gray-300 p-3 font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </label>

                    <label htmlFor="contact-email" className="flex flex-col gap-2 font-medium">
                        Email
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={formInput.email}
                            onChange={(e) => setFormInput({ ...formInput, email: e.target.value })}
                            className="w-full rounded-md border border-gray-300 p-3 font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </label>

                    <label htmlFor="contact-message" className="flex flex-col gap-2 font-medium">
                        Message
                        <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            required
                            value={formInput.message}
                            onChange={(e) => setFormInput({ ...formInput, message: e.target.value })}
                            className="w-full resize-y rounded-md border border-gray-300 p-3 font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </label>

                    <button
                        type="submit"
                        className="self-start rounded bg-[#f6b10e] px-4 py-2 font-bold text-white hover:bg-[#e59e00] focus:outline-none focus:ring-2 focus:ring-[#f6b10e] focus:ring-offset-2"
                    >
                        Send Message
                    </button>
                </form>
            </section>
        </main>
    )
}