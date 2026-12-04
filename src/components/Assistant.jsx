import { useEffect, useRef, useState } from 'react'

const initialMessages = [
  { role: 'assistant', text: 'Hi! I am GlobalWebDevs Assistant, here to help you with our website development, custom app, AI, automation, domain and hosting services.' },
]

const quickQuestions = ['What services do you offer?', 'How much does a website cost?', 'Can you integrate AI?', 'How do I start a project?']

function getAnswer(question) {
  const text = question.toLowerCase()

  if (/hello|hi\b|hey/.test(text)) return 'Hello! Tell me what you are planning to build, and I will help you choose the right service.'
  if (/ai|artificial intelligence|assistant|chatbot/.test(text)) return 'We provide AI integration for chat assistants, business automation, document search and third-party AI APIs. We can connect approved business data and create secure workflows for your website or application.'
  if (/automation|workflow|repetitive|approve|notification|crm|data entry/.test(text)) return 'Our Business Automation service connects websites, forms, apps and third-party tools to automate enquiries, approvals, reporting, notifications and recurring operational tasks.'
  if (/domain|dns|ssl|email setup/.test(text)) return 'We help with domain name selection, purchase support, DNS configuration, SSL setup and domain connections. We can also guide you through professional email setup.'
  if (/hosting|host|server|maintenance|backup/.test(text)) return 'We provide hosting setup, SSL, deployment and backup planning. Hosting requirements are selected based on your website or application, expected traffic and technical stack.'
  if (/custom app|web app|portal|dashboard|application|e-commerce|online store/.test(text)) return 'We build custom web applications such as dashboards, client portals, booking systems, internal tools and e-commerce stores. We can also integrate APIs and existing business systems.'
  if (/cost|price|pricing|budget|quote/.test(text)) return 'Pricing depends on the number of pages or features, design needs, integrations, hosting and timeline. Use the contact form to share your requirements for a tailored quote.'
  if (/time|timeline|long|duration|delivery/.test(text)) return 'A standard website usually takes several weeks. Custom applications or integrations may take longer based on scope, testing and third-party integrations.'
  if (/website|web development|site|redesign|existing/.test(text)) return 'Our website development service includes custom responsive implementation, performance optimization, contact forms, integrations and SEO-ready structure. We can also improve or rebuild an existing website.'
  if (/portfolio|project|work/.test(text)) return 'You can view top projects on the Portfolio page. We have work across AI platforms, lifestyle brands, interior design and architecture.'
  if (/start|contact|consultation|hire|begin/.test(text)) return 'Use the Contact Us page to share your project, preferred service and phone number. We will review it and reply with clear next steps.'
  if (/service|offer|provide/.test(text)) return 'We offer Website Development, Custom Web Apps, AI Integration, Business Automation, Domain Purchase and Hosting services.'

  return 'Sorry, I do not have enough information to answer that question. Email support.globalwebdevs@gmail.com or call/message us at +91 7982764705 for direct assistance.'
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(initialMessages)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = (text) => {
    const message = text.trim()
    if (!message) return
    setMessages((current) => [...current, { role: 'user', text: message }, { role: 'assistant', text: getAnswer(message) }])
    setInput('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="fixed bottom-4 right-4 z-[80] flex flex-col items-end sm:bottom-6 sm:right-6" aria-live="polite">
      {open && (
        <div className="mb-3 flex h-[520px] max-h-[calc(100vh-110px)] w-[calc(100vw-32px)] flex-col overflow-hidden rounded-[22px] border border-[#dedde5] bg-white shadow-[0_24px_70px_rgba(21,21,42,.22)] sm:w-[370px]">
          <div className="flex items-center justify-between bg-[#171725] px-5 py-4 text-white">
            <div className="flex items-center gap-3"><span className="relative grid h-10 w-10 place-items-center rounded-full bg-[#7252d6]"><img className="h-6 w-6 object-contain brightness-0 invert" src="/favicon.svg" alt="" /><span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#171725] bg-[#75ba83]" /></span><div><b className="block text-sm">GlobalWebDevs Assistant</b><small className="text-[11px] text-[#bbb8c8]">Online · Service support</small></div></div>
            <button className="grid h-9 w-9 place-items-center rounded-full text-xl transition hover:bg-white/10" type="button" onClick={() => setOpen(false)} aria-label="Close assistant">×</button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div className={`mb-3 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`} key={`${message.role}-${index}`}>
                <div className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'rounded-br-md bg-[#7252d6] text-white' : 'rounded-bl-md bg-[#f1eff7] text-[#4f4e60]'}`}>{message.text}</div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {quickQuestions.map((question) => <button className="rounded-full border border-[#dddde5] px-3 py-2 text-xs font-bold text-[#7252d6] transition hover:border-[#7252d6] hover:bg-[#f5f2ff]" type="button" key={question} onClick={() => sendMessage(question)}>{question}</button>)}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="flex gap-2 border-t border-[#eceaf1] p-3" onSubmit={handleSubmit}>
            <input className="min-w-0 flex-1 rounded-full border border-[#dedde5] px-4 py-3 text-sm outline-none focus:border-[#7252d6]" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about our services..." aria-label="Ask the assistant" />
            <button className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#15152a] text-lg text-white transition hover:scale-105" type="submit" aria-label="Send message">↑</button>
          </form>
        </div>
      )}

      {!open && (
        <button className="assistant-popup mb-3 mr-1 flex max-w-[260px] items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 text-left shadow-[0_14px_40px_rgba(21,21,42,.16)]" type="button" onClick={() => setOpen(true)} aria-label="Open the assistant chat">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#7252d6]"><img className="h-5 w-5 object-contain brightness-0 invert" src="/favicon.svg" alt="" /><span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#75ba83]" /></span>
          <span><b className="block text-sm text-[#15152a]">Need help choosing a service?</b><small className="mt-0.5 block text-[11px] text-[#777589]">Ask our AI assistant</small></span>
          <span className="ml-auto text-lg text-[#7252d6]">→</span>
        </button>
      )}

      <div className="flex gap-2">
        <button className="group relative grid h-16 w-16 place-items-center rounded-full bg-[#171725] text-white shadow-[0_16px_38px_rgba(21,21,42,.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(114,82,214,.35)]" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? 'Close assistant' : 'Open assistant'} aria-expanded={open}>
          <span className="absolute inset-2 rounded-full border border-white/15" />
          {open ? <span className="text-2xl">×</span> : <img className="h-9 w-9 object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-110" src="/favicon.svg" alt="AI assistant" />}
        </button>

        <a href="https://wa.me/917982764705?text=Hi%20GlobalWebDevs%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" aria-label="Chat with GlobalWebDevs on WhatsApp" title="Chat on WhatsApp" className="group relative grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_38px_rgba(37,211,102,.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(37,211,102,.35)]">
          <svg className="h-9 w-9 fill-current" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.04 3.2A12.74 12.74 0 0 0 5.1 22.55L3.2 28.8l6.42-1.68A12.77 12.77 0 1 0 16.04 3.2Zm0 23.25c-2 0-3.96-.54-5.67-1.57l-.41-.24-3.8 1 1.02-3.69-.26-.42a10.6 10.6 0 1 1 9.12 5Zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.15-.15.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </a>
      </div>
    </div>
  )
}
