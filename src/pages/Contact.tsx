import React from 'react'

export default function Contact(){
  return (
    <section className="max-w-2xl">
      <h2 className="text-2xl font-semibold">Get in touch</h2>
      <p className="mt-3 text-slate-600">I’m open to freelance and full-time opportunities. Drop a message:</p>
      <form className="mt-6 grid gap-3">
        <input className="border rounded px-3 py-2" placeholder="Your name" />
        <input className="border rounded px-3 py-2" placeholder="Your email" />
        <textarea className="border rounded px-3 py-2" rows={5} placeholder="Message"></textarea>
        <div>
          <button className="px-4 py-2 bg-violet-600 text-white rounded">Send</button>
        </div>
      </form>
    </section>
  )
}
