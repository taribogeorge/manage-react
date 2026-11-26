const features = [
  {
    number: "01",
    title: "Track company-wide progress",
    text: "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.",
  },
  {
    number: "02",
    title: "Advanced built-in reports",
    text: "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.",
  },
  {
    number: "03",
    title: "Everything you need in one place",
    text: "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.",
  },
]

function Features() {
  return (
    <section className="flex flex-col gap-10 py-16 md:flex-row">
      <div className="text-center md:w-1/2 md:text-left">
        <h2 className="text-3xl font-bold text-navy">What’s different about Manage?</h2>
        <p className="mt-6 text-base text-gray-500">
          Manage provides all the functionality your team needs, without the complexity. Our software is tailor-made for modern digital product teams.
        </p>
      </div>

      <ol className="space-y-10 text-left md:w-1/2">
        {features.map(function (feature) {
          return (
            <li key={feature.number} className="grid grid-cols-[auto_1fr] items-center gap-x-4">
              <span className="badge">{feature.number}</span>
              <h3 className="text-base font-bold text-navy">{feature.title}</h3>
              <p className="col-span-2 mt-2 text-gray-500 md:col-span-1 md:col-start-2">{feature.text}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default Features
