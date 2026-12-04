import { useRef, useState } from 'react'

const countryCodes = [
  ['Afghanistan', '+93'], ['Albania', '+355'], ['Algeria', '+213'], ['American Samoa', '+1-684'],
  ['Andorra', '+376'], ['Angola', '+244'], ['Anguilla', '+1-264'], ['Antigua and Barbuda', '+1-268'],
  ['Argentina', '+54'], ['Armenia', '+374'], ['Aruba', '+297'], ['Australia', '+61'], ['Austria', '+43'],
  ['Azerbaijan', '+994'], ['Bahamas', '+1-242'], ['Bahrain', '+973'], ['Bangladesh', '+880'],
  ['Barbados', '+1-246'], ['Belarus', '+375'], ['Belgium', '+32'], ['Belize', '+501'], ['Benin', '+229'],
  ['Bermuda', '+1-441'], ['Bhutan', '+975'], ['Bolivia', '+591'], ['Bosnia and Herzegovina', '+387'],
  ['Botswana', '+267'], ['Brazil', '+55'], ['British Virgin Islands', '+1-284'], ['Brunei', '+673'],
  ['Bulgaria', '+359'], ['Burkina Faso', '+226'], ['Burundi', '+257'], ['Cambodia', '+855'], ['Cameroon', '+237'],
  ['Canada', '+1'], ['Cape Verde', '+238'], ['Cayman Islands', '+1-345'], ['Central African Republic', '+236'],
  ['Chad', '+235'], ['Chile', '+56'], ['China', '+86'], ['Colombia', '+57'], ['Comoros', '+269'],
  ['Congo', '+242'], ['Congo (DRC)', '+243'], ['Cook Islands', '+682'], ['Costa Rica', '+506'],
  ['Croatia', '+385'], ['Cuba', '+53'], ['Curaçao', '+599'], ['Cyprus', '+357'], ['Czechia', '+420'],
  ['Denmark', '+45'], ['Djibouti', '+253'], ['Dominica', '+1-767'], ['Dominican Republic', '+1-809'],
  ['Ecuador', '+593'], ['Egypt', '+20'], ['El Salvador', '+503'], ['Equatorial Guinea', '+240'],
  ['Eritrea', '+291'], ['Estonia', '+372'], ['Eswatini', '+268'], ['Ethiopia', '+251'],
  ['Falkland Islands', '+500'], ['Faroe Islands', '+298'], ['Fiji', '+679'], ['Finland', '+358'],
  ['France', '+33'], ['French Guiana', '+594'], ['French Polynesia', '+689'], ['Gabon', '+241'],
  ['Gambia', '+220'], ['Georgia', '+995'], ['Germany', '+49'], ['Ghana', '+233'], ['Gibraltar', '+350'],
  ['Greece', '+30'], ['Greenland', '+299'], ['Grenada', '+1-473'], ['Guadeloupe', '+590'], ['Guam', '+1-671'],
  ['Guatemala', '+502'], ['Guernsey', '+44'], ['Guinea', '+224'], ['Guinea-Bissau', '+245'], ['Guyana', '+592'],
  ['Haiti', '+509'], ['Honduras', '+504'], ['Hong Kong', '+852'], ['Hungary', '+36'], ['Iceland', '+354'],
  ['India', '+91'], ['Indonesia', '+62'], ['Iran', '+98'], ['Iraq', '+964'], ['Ireland', '+353'],
  ['Isle of Man', '+44'], ['Israel', '+972'], ['Italy', '+39'], ['Ivory Coast', '+225'], ['Jamaica', '+1-876'],
  ['Japan', '+81'], ['Jersey', '+44'], ['Jordan', '+962'], ['Kazakhstan', '+7'], ['Kenya', '+254'],
  ['Kiribati', '+686'], ['Kosovo', '+383'], ['Kuwait', '+965'], ['Kyrgyzstan', '+996'], ['Laos', '+856'],
  ['Latvia', '+371'], ['Lebanon', '+961'], ['Lesotho', '+266'], ['Liberia', '+231'], ['Libya', '+218'],
  ['Liechtenstein', '+423'], ['Lithuania', '+370'], ['Luxembourg', '+352'], ['Macau', '+853'], ['Madagascar', '+261'],
  ['Malawi', '+265'], ['Malaysia', '+60'], ['Maldives', '+960'], ['Mali', '+223'], ['Malta', '+356'],
  ['Marshall Islands', '+692'], ['Martinique', '+596'], ['Mauritania', '+222'], ['Mauritius', '+230'],
  ['Mayotte', '+262'], ['Mexico', '+52'], ['Micronesia', '+691'], ['Moldova', '+373'], ['Monaco', '+377'],
  ['Mongolia', '+976'], ['Montenegro', '+382'], ['Montserrat', '+1-664'], ['Morocco', '+212'],
  ['Mozambique', '+258'], ['Myanmar', '+95'], ['Namibia', '+264'], ['Nauru', '+674'], ['Nepal', '+977'],
  ['Netherlands', '+31'], ['New Caledonia', '+687'], ['New Zealand', '+64'], ['Nicaragua', '+505'],
  ['Niger', '+227'], ['Nigeria', '+234'], ['Niue', '+683'], ['North Korea', '+850'], ['North Macedonia', '+389'],
  ['Northern Mariana Islands', '+1-670'], ['Norway', '+47'], ['Oman', '+968'], ['Pakistan', '+92'],
  ['Palau', '+680'], ['Palestine', '+970'], ['Panama', '+507'], ['Papua New Guinea', '+675'], ['Paraguay', '+595'],
  ['Peru', '+51'], ['Philippines', '+63'], ['Poland', '+48'], ['Portugal', '+351'], ['Puerto Rico', '+1-787'],
  ['Qatar', '+974'], ['Réunion', '+262'], ['Romania', '+40'], ['Russia', '+7'], ['Rwanda', '+250'],
  ['Saint Barthélemy', '+590'], ['Saint Kitts and Nevis', '+1-869'], ['Saint Lucia', '+1-758'],
  ['Saint Martin', '+590'], ['Saint Pierre and Miquelon', '+508'], ['Saint Vincent and the Grenadines', '+1-784'],
  ['Samoa', '+685'], ['San Marino', '+378'], ['São Tomé and Príncipe', '+239'], ['Saudi Arabia', '+966'],
  ['Senegal', '+221'], ['Serbia', '+381'], ['Seychelles', '+248'], ['Sierra Leone', '+232'], ['Singapore', '+65'],
  ['Sint Maarten', '+1-721'], ['Slovakia', '+421'], ['Slovenia', '+386'], ['Solomon Islands', '+677'],
  ['Somalia', '+252'], ['South Africa', '+27'], ['South Korea', '+82'], ['South Sudan', '+211'], ['Spain', '+34'],
  ['Sri Lanka', '+94'], ['Sudan', '+249'], ['Suriname', '+597'], ['Sweden', '+46'], ['Switzerland', '+41'],
  ['Syria', '+963'], ['Taiwan', '+886'], ['Tajikistan', '+992'], ['Tanzania', '+255'], ['Thailand', '+66'],
  ['Timor-Leste', '+670'], ['Togo', '+228'], ['Tokelau', '+690'], ['Tonga', '+676'],
  ['Trinidad and Tobago', '+1-868'], ['Tunisia', '+216'], ['Turkey', '+90'], ['Turkmenistan', '+993'],
  ['Turks and Caicos Islands', '+1-649'], ['Tuvalu', '+688'], ['Uganda', '+256'], ['Ukraine', '+380'],
  ['United Arab Emirates', '+971'], ['United Kingdom', '+44'], ['United States', '+1'],
  ['United States Virgin Islands', '+1-340'], ['Uruguay', '+598'], ['Uzbekistan', '+998'], ['Vanuatu', '+678'],
  ['Vatican City', '+379'], ['Venezuela', '+58'], ['Vietnam', '+84'], ['Wallis and Futuna', '+681'],
  ['Yemen', '+967'], ['Zambia', '+260'], ['Zimbabwe', '+263'],
]

export default function Contact() {
  const formRef = useRef(null)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSending(true)
    setSent(false)
    setError('')

    try {
      const response = await fetch(event.currentTarget.action, {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) throw new Error('Unable to send your enquiry')

      setSent(true)
      formRef.current?.reset()
    } catch {
      setError('Sorry, we could not send your enquiry. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <form ref={formRef} className="w-full rounded-2xl bg-white p-5 shadow-[0_25px_50px_rgba(82,69,130,.12)] md:p-8" action="https://formsubmit.co/support.globalwebdevs@gmail.com" method="POST" onSubmit={handleSubmit} data-reveal>
      <input type="hidden" name="_subject" value="New GlobalWebDevs website enquiry" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2"><div className="mb-4"><label className="flex flex-col gap-2 text-xs font-bold">Name<input className="w-full border-0 border-b border-[#dddde5] px-1 py-3 outline-none focus:border-[#7252d6]" name="name" required /></label></div><div className="mb-4"><label className="flex flex-col gap-2 text-xs font-bold">Email address<input className="w-full border-0 border-b border-[#dddde5] px-1 py-3 outline-none focus:border-[#7252d6]" name="email" type="email" placeholder="you@example.com" required /></label></div></div>
      <div className="grid gap-4 md:grid-cols-2"><div className="mb-4 flex flex-col gap-2 text-xs font-bold"><span>Phone number</span><div className="flex items-end border-b border-[#dddde5] focus-within:border-[#7252d6]"><select className="w-[118px] border-0 bg-transparent px-1 py-3 outline-none" name="country_code" defaultValue="+91" aria-label="Country code">{countryCodes.map(([country, code]) => <option key={`${country}-${code}`} value={code}>{country} ({code})</option>)}</select><input className="min-w-0 flex-1 border-0 px-2 py-3 outline-none" name="phone" type="tel" /></div></div><label className="mb-4 flex flex-col gap-2 text-xs font-bold">I'm interested in<select className="w-full border-0 border-b border-[#dddde5] px-1 py-3 outline-none focus:border-[#7252d6]" name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website development</option><option>Custom web apps</option><option>Domain purchase</option><option>Hosting</option><option>AI integration</option><option>Business automation</option><option>E-Commerce Website</option></select></label></div>
      <label className="mb-4 flex flex-col gap-2 text-xs font-bold">Tell us about your project<textarea className="w-full resize-y border-0 border-b border-[#dddde5] px-1 py-3 outline-none focus:border-[#7252d6]" name="message" placeholder="A few words about your idea, timeline or budget..." rows="4"  /></label>
      <button className="mt-1 inline-flex w-full items-center justify-between rounded-full bg-[#15152a] px-5 py-4 font-bold text-white disabled:opacity-60 md:w-auto md:min-w-[180px]" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send enquiry'} <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#15152a]">↗</span></button>
      {sent && <p className="mt-3 text-sm text-[#4f7956]">Thanks! Your enquiry has been sent. We'll be in touch soon.</p>}{error && <p className="mt-3 text-sm text-[#a84b4b]">{error}</p>}
    </form>
  )
}
