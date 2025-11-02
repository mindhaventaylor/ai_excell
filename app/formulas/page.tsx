import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function FormulasPage() {
  const categories = [
    {
      title: 'Mathematical',
      items: ['SUM, SUMIF, SUMIFS', 'AVERAGE, AVERAGEIF', 'COUNT, COUNTIF, COUNTIFS', 'MIN, MAX, MEDIAN', 'ROUND, ROUNDUP, ROUNDDOWN']
    },
    {
      title: 'Lookup & Reference',
      items: ['VLOOKUP, HLOOKUP', 'XLOOKUP, LOOKUP', 'INDEX, MATCH', 'OFFSET, INDIRECT', 'CHOOSE, FILTER']
    },
    {
      title: 'Text Functions',
      items: ['CONCATENATE, TEXTJOIN', 'LEFT, RIGHT, MID', 'UPPER, LOWER, PROPER', 'TRIM, SUBSTITUTE', 'FIND, SEARCH, LEN']
    },
    {
      title: 'Date & Time',
      items: ['TODAY, NOW, DATE', 'YEAR, MONTH, DAY', 'DATEDIF, NETWORKDAYS', 'EOMONTH, EDATE', 'WEEKDAY, WORKDAY']
    },
    {
      title: 'Logical',
      items: ['IF, IFS, IFERROR', 'AND, OR, NOT', 'SWITCH, XOR', 'TRUE, FALSE', 'IFNA, ISBLANK']
    },
    {
      title: 'Financial',
      items: ['NPV, IRR, XIRR', 'PMT, PV, FV', 'RATE, NPER', 'SLN, DDB, SYD', 'PRICE, YIELD']
    }
  ]

  return (
    <>
      <Navbar />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Excel Formula Categories</h1>
          <p className="text-text-gray text-center mb-12 max-w-3xl mx-auto">
            Generate any Excel formula instantly with AI. Just describe what you need in plain English.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {categories.map((category) => (
              <div key={category.title} className="bg-card-bg border border-border-gray rounded-xl p-6 hover:border-primary-blue transition">
                <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
                <ul className="space-y-2 text-text-gray text-sm">
                  {category.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center bg-card-bg border border-border-gray rounded-xl p-12">
            <h2 className="text-2xl font-bold mb-4">Ready to Generate Your Formula?</h2>
            <p className="text-text-gray mb-6">
              Join thousands of users who are saving time with AI-powered Excel formulas.
            </p>
            <Link
              href="/signup"
              className="inline-block px-8 py-3 rounded-lg bg-primary-blue hover:bg-blue-600 transition font-medium text-lg"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
