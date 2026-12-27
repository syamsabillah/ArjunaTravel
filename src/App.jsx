import { createContext, useContext, useEffect, useState } from 'react'
import { motion, MotionConfig } from 'motion/react'
import { image } from 'motion/react-client'

// ===== config =====
const BRAND = 'Arjuna Transport Service'
const LOGO = '../public/LOGO.jpg' // taruh file di public/, lalu isi 'logo.png'
const WA_NUMBER = '6281329679479' // ganti
const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

const PHOTOS = {
  batang:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP0WuNaQLck_aKXxj74sVhNC3FMXXQ1N0aVzUZ7sqJcYxtKrBM7grNTxjY&s=10',
  dieng: 'https://ik.imagekit.io/tvlk/blog/2024/07/shutterstock_2192838881.jpg',
  bromo:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaj9pNHKWeKab53gwCIR2hvEJbOviOcqJIpP5ZZk8ikA&s=10',
}


const CARS = [
  { name: 'Toyota Innova', image: '/cars/innova.png' },
  {
    name: 'Toyota New Avanza',
    price: 350000,
    image:
      
      '/cars/avanza.png',
  },
  {
    name:"Honda Mobilio", price:300000,image:'../public/cars/mobilio.png'
  },
  { name: 'Honda Brio', price: 300000, image: '/cars/brio.png' },
  {
    name: 'Toyota Hiace',
    price: 1200000,
    driver: true,
    image:
      "/cars/hiace.png",
  },
  {
    name:'Mobil Lainnya',
    driver: true,
    image:"../public/cars/pajero.png"
  }
]

// ===== i18n =====
const text = {
  id: {
    nav: ['Wisata', 'Sewa mobil', 'VVIP', 'Pesan'],
    chat: 'Chat WhatsApp',
    heroTitle: 'Dari pantai Batang sampai kawah Bromo',
    heroSub: 'Paket wisata Jawa, sewa mobil, dan layanan rombongan VVIP.',
    plan: 'Rencanakan perjalanan',
    tours: 'Pilih tujuan wisata',
    ask: 'Tanya harga',
    trips: [
      'Santai di pesisir dan kebun teh.',
      'Berburu matahari terbit di udara dingin.',
      'Naik jip melintasi lautan pasir.',
    ],
    rental: 'Sewa mobil',
    rentalSub: 'Tersedia lepas kunci atau dengan driver.',
    withDriver: 'Dengan driver',
    other: 'Mobil lainnya',
    book: 'Pesan mobil',
    noPhoto: 'Foto menyusul',
    vvip: 'Rombongan VVIP',
    quote: 'Minta penawaran',
    services: [
      [
        'Tamu perusahaan',
        'Penjemputan bandara atau stasiun untuk direksi dan tamu penting.',
      ],
      ['Konvoi rombongan', 'Beberapa unit dengan satu koordinator perjalanan.'],
      ['Acara khusus', 'Rute disusun mengikuti agenda acara.'],
    ],
    form: 'Pesan lewat WhatsApp',
    name: 'Nama',
    service: 'Layanan',
    car: 'Pilih mobil',
    date: 'Tanggal berangkat',
    people: 'Jumlah orang',
    send: 'Kirim ke WhatsApp',
    options: [
      'Paket Tour Batang',
      'Paket Tour Wonosobo - Dieng',
      'Paket Tour Bromo',
      'Sewa lepas kunci',
      'Sewa dengan driver',
      'Rombongan VVIP',
    ],
    hello: 'Halo Arjuna Transport Service, saya tertarik dengan',
    tagline: 'Tour, travel, dan sewa mobil di Jawa Tengah.',
  },
  en: {
    nav: ['Tours', 'Car rental', 'VVIP', 'Book'],
    chat: 'WhatsApp us',
    heroTitle: 'From the Batang coast to the Bromo crater',
    heroSub: 'Java tour packages, car rental, and VVIP group service.',
    plan: 'Plan your trip',
    tours: 'Choose a destination',
    ask: 'Ask for price',
    trips: [
      'Unwind by the coast and tea plantations.',
      'Chase the sunrise in cool mountain air.',
      'Ride a jeep across the sea of sand.',
    ],
    rental: 'Car rental',
    rentalSub: 'Self-drive or with a driver.',
    withDriver: 'With driver',
    other: 'Other cars',
    book: 'Book this car',
    noPhoto: 'Photo coming soon',
    vvip: 'VVIP groups',
    quote: 'Request a quote',
    services: [
      [
        'Corporate guests',
        'Airport or station pickup for executives and important guests.',
      ],
      ['Group convoys', 'Several vehicles with one trip coordinator.'],
      ['Special events', 'Routes planned around your agenda.'],
    ],
    form: 'Book via WhatsApp',
    name: 'Name',
    service: 'Service',
    car: 'Choose a car',
    date: 'Departure date',
    people: 'Number of people',
    send: 'Send to WhatsApp',
    options: [
      'Batang tour',
      'Wonosobo - Dieng tour',
      'Bromo tour',
      'Self-drive rental',
      'Rental with driver',
      'VVIP group',
    ],
    hello: 'Hello Arjuna Transport Service, I am interested in',
    tagline: 'Tours, travel, and car rental in Central Java.',
  },
}

const Ctx = createContext()
const useLang = () => useContext(Ctx)

function LangProvider({ children }) {
  const [lang, setLang] = useState('id')
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return (
    <Ctx.Provider value={{ lang, setLang, t: text[lang] }}>
      {children}
    </Ctx.Provider>
  )
}

// ===== Reveal =====
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}

// ===== Logo =====
function Logo() {
  const [missing, setMissing] = useState(false)
  return (
    <a href="#" className="flex items-center gap-2 font-display text-xl font-extrabold">
      {missing ? (
        <span className="grid h-10 w-10 place-items-center rounded-lg border-2 border-dashed border-sunset text-[10px]">
          Logo
        </span>
      ) : (
        <img src="/LOGO.jpg" alt="" onError={() => setMissing(true)} className="h-10 w-10 object-contain" />
      )}
      {BRAND}
    </a>
  )
}

// ===== Navbar =====
const hrefs = ['#wisata', '#sewa', '#vvip', '#pesan']

function Navbar() {
  const { t, lang, setLang } = useLang()
  return (
    <header className="sticky top-0 z-10 bg-cream/95 text-forest shadow-sm">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Logo />
        <ul className="order-last flex w-full gap-5 text-sm font-semibold md:order-none md:w-auto">
          {t.nav.map((label, i) => (
            <li key={label}>
              <a href={hrefs[i]} className="hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 text-sm font-semibold">
          {['id', 'en'].map((code) => (
            <button
              key={code}
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
              className={`rounded-full px-3 py-1 ${lang === code ? 'bg-forest text-cream' : ''}`}
            >
              {code === 'id' ? 'ID' : 'EN'}
            </button>
          ))}
          <a
            href={waLink(t.hello)}
            className="hidden rounded-full bg-sunset px-4 py-2 text-ink sm:block"
          >
            {t.chat}
          </a>
        </div>
      </nav>
    </header>
  )
}


 // ===== Hero =====
const stops = [
  ['Batang', PHOTOS.batang, 'h-40 md:h-52', '0 MDPL'],
  ['Dieng', PHOTOS.dieng, 'h-56 md:h-72', '2,093 MDPL'],
  ['Bromo', PHOTOS.bromo, 'h-64 md:h-96', '2,329 MDPL'],
]

function Hero() {
  const { t } = useLang()

  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 text-forest">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          {t.heroTitle}
        </h1>

        <p className="mt-5 max-w-xl text-lg text-ink">
          {t.heroSub}
        </p>

        <a
          href="#pesan"
          className="mt-7 inline-block rounded-full bg-forest px-7 py-3 font-semibold text-cream"
        >
          {t.plan}
        </a>
      </motion.div>

      <div className="mt-12 grid grid-cols-3 items-end gap-2 md:gap-4">
        {stops.map(([name, src, height, elevation], i) => (
          <motion.figure
            key={name}
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3 + i * 0.2,
              type: 'spring',
              bounce: 0.3,
            }}
            className={`${height} relative overflow-hidden rounded-t-[3rem] bg-sage`}
          >
            <img
              src={src}
              alt={name}
              className="h-full w-full object-cover"
            />

            {/* MDPL Badge */}
            <div className="absolute left-2 top-3 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-extrabold text-forest shadow-md backdrop-blur-sm md:left-4 md:top-5 md:px-4 md:py-2 md:text-sm">
              {elevation}
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 bg-forest/85 py-2 text-center font-display font-extrabold text-cream">
              {name}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}


// ===== Destinations =====
const trips = [
  [
    'Batang',
    PHOTOS.batang,
    'Pantai Sigandu, Kebun Teh Pagilaran, Pantai Ujungnegoro',
  ],
  [
    'Dieng, Wonosobo',
    PHOTOS.dieng,
    'Bukit Sikunir, Telaga Warna, Candi Arjuna',
  ],
  ['Bromo', PHOTOS.bromo, 'Penanjakan, Pasir Berbisik, Bukit Teletubbies'],
]

function Destinations() {
  const { t } = useLang()
  return (
    <section id="wisata" className="scroll-mt-28 bg-forest py-20 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-extrabold md:text-4xl">{t.tours}</h2>
        {trips.map(([area, src, spots], i) => (
          <Reveal
            key={area}
            className="mt-10 grid items-center gap-6 md:grid-cols-2"
          >
            <img
              src={src}
              alt={area}
              loading="lazy"
              className={`h-64 w-full rounded-3xl object-cover ${i % 2 ? 'md:order-last' : ''}`}
            />
            <div>
              <h3 className="text-2xl font-bold text-sage">{area}</h3>
              <p className="mt-2 text-lg">{t.trips[i]}</p>
              <p className="mt-2 text-sm">{spots}</p>
              <a
                href={waLink(`${t.hello} ${area}`)}
                className="mt-5 inline-block rounded-full bg-sunset px-6 py-2 font-semibold text-ink"
              >
                {t.ask}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ===== CarCard =====
function CarCard({ name, image, price, driver }) {
  const { t } = useLang()
  const [broken, setBroken] = useState(!image)
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl bg-white"
    >
      {broken ? (
        <div className="grid h-44 place-items-center bg-sage text-sm">
          {t.noPhoto}
        </div>
      ) : (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-44 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-forest">{name}</h3>
        {driver && <p className="text-sm">{t.withDriver}</p>}
        <p className="mb-4 mt-2 font-display text-2xl font-extrabold">
          {price ? `Rp ${price.toLocaleString('id-ID')}` : t.ask}
        </p>
        <a
          href={waLink(`${t.hello} ${name}`)}
          className="mt-auto rounded-full bg-forest py-2 text-center font-semibold text-cream"
        >
          {t.book}
        </a>
      </div>
    </motion.article>
  )
}

// ===== CarRental =====
function CarRental() {
  const { t } = useLang()
  return (
    <section id="sewa" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20">
      <h2 className="text-3xl font-extrabold text-forest md:text-4xl">
        {t.rental}
      </h2>
      <p className="mt-2">{t.rentalSub}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...CARS].map((car, i) => (
          <Reveal key={car.name} delay={(i % 3) * 0.1}>
            <CarCard {...car} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ===== Vvip =====
function Vvip() {
  const { t } = useLang()
  return (
    <section id="vvip" className="scroll-mt-28 bg-sage py-20 text-forest">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-extrabold md:text-4xl">{t.vvip}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {t.services.map(([title, desc], i) => (
            <Reveal
              key={i}
              delay={i * 0.15}
              className="border-t-4 border-sunset pt-4"
            >
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-ink">{desc}</p>
            </Reveal>
          ))}
        </div>
        <a
          href={waLink(`${t.hello} VVIP`)}
          className="mt-10 inline-block rounded-full bg-forest px-7 py-3 font-semibold text-cream"
        >
          {t.quote}
        </a>
      </div>
    </section>
  )
}

// ===== Booking =====
const field =
  'mt-1 w-full rounded-xl border-2 border-forest/25 bg-white px-4 py-3'

function Booking() {
  const { t } = useLang()
  const [data, setData] = useState({
   name: '',
  service: '0',
  startDate: '',
  endDate: '',
  people: 2,
  car: '',
  })

  // Only cars without driver: true are available for self-drive rental.
  const selfDriveCars = CARS.filter((car) => !car.driver)
  const isSelfDrive = Number(data.service) === 3
  const selectedCar = selfDriveCars.find((car) => car.name === data.car)

  const bind = (key) => ({
    value: data[key],
    onChange: (e) =>
      setData((previous) => ({ ...previous, [key]: e.target.value })),
    className: field,
    required: true,
  })

  const handleServiceChange = (e) => {
    setData((previous) => ({
      ...previous,
      service: e.target.value,
      car: '',
    }))
  }

  const submit = (e) => {
    
  e.preventDefault()

  const serviceName = t.options[Number(data.service)]

  if (new Date(data.endDate) < new Date(data.startDate)) {
  alert('Tanggal selesai tidak boleh sebelum tanggal mulai.')
  return
}
  const carInfo = isSelfDrive && selectedCar
    ? `\n${t.car}: ${selectedCar.name}${
        selectedCar.price
          ? `\nHarga: Rp ${selectedCar.price.toLocaleString('id-ID')}`
          : ''
      }`
    : ''

  const msg = `${t.hello} ${serviceName}.
${t.name}: ${data.name}.
Tanggal mulai: ${data.startDate}.
Tanggal selesai: ${data.endDate}.
${t.people}: ${data.people}.${carInfo}`

  window.open(waLink(msg), '_blank', 'noopener,noreferrer')
}

  return (
    <section id="pesan" className="mx-auto max-w-2xl scroll-mt-28 px-5 py-20">
      <h2 className="text-3xl font-extrabold text-forest md:text-4xl">
        {t.form}
      </h2>
      <form onSubmit={submit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <label>
          {t.name}
          <input {...bind('name')} />
        </label>

        <label>
          {t.service}
          <select
            {...bind('service')}
            onChange={handleServiceChange}
          >
            {t.options.map((option, index) => (
              <option key={option} value={index}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {isSelfDrive && (
          <label className="sm:col-span-2">
            {t.car}
            <select {...bind('car')}>
              <option value="" disabled>
                {t.car}
              </option>
              {selfDriveCars.map((car) => (
                <option key={car.name} value={car.name}>
                  {car.name}
                  {car.price
                    ? ` - Rp ${car.price.toLocaleString('id-ID')}`
                    : ''}
                </option>
              ))}
            </select>

            {selectedCar && (
              <div className="mt-3 rounded-xl bg-sage/30 p-4">
                <p className="font-bold text-forest">{selectedCar.name}</p>
                <p className="text-sm text-ink">
                  {selectedCar.price
                    ? `Rp ${selectedCar.price.toLocaleString('id-ID')}`
                    : t.ask}
                </p>
              </div>
            )}
          </label>
        )}

      <div className="sm:col-span-2 grid grid-cols-2 gap-3">
  <label>
    Tanggal mulai
    <input
      type="date"
      {...bind('startDate')}
      min={new Date().toISOString().split('T')[0]}
    />
  </label>

  <label>
    Tanggal selesai
    <input
      type="date"
      {...bind('endDate')}
      min={data.startDate || new Date().toISOString().split('T')[0]}
    />
  </label>
</div>

        <label>
          {t.people}
          <input type="number" min="1" {...bind('people')} />
        </label>

        <button className="rounded-full bg-sunset py-3 font-semibold text-ink sm:col-span-2">
          {t.send}
        </button>
      </form>
    </section>
  )
}

// ===== Footer =====
function Footer() {
  const { t } = useLang()
  return (
    <footer className="flex flex-col items-center gap-3 bg-forest px-5 py-10 text-cream">
      <Logo />
      <p>{t.tagline}</p>
    </footer>
  )
}

// ===== App =====
function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <CarRental />
        <Vvip />
        <Booking />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Page />
      </LangProvider>
    </MotionConfig>
  )
}
