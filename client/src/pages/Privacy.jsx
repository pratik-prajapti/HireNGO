import React from 'react'
const Privacy = () => {
   const sections = [
    {title: '1. Information We May Collect',
      content: 'Information you provide when using HireNGO may include your name, email address, contact details, account information, and information submitted through forms on the platform.',
    },
    {title: '2. How We Use Information',
      content: 'Information may be used to operate and maintain the platform, connect users with NGO opportunities, respond to enquiries, improve our services, and communicate important updates.',
    },
    { title: '3. Sharing of Information',
      content: 'Information may be shared with relevant NGOs or organizations when necessary to provide platform services. We do not authorize the use of personal information for unrelated purposes.',
    },
    {  title: '4. Data Security',
      content: 'We aim to use reasonable security measures to protect information. However, no online system can guarantee complete security.',
    },
    { title: '5. Cookies',
      content: 'The platform may use cookies or similar technologies to support essential functionality and improve the user experience.',
    },
    { title: '6. Data Retention',
      content: 'Information may be retained for as long as necessary to provide services, meet operational requirements, or comply with applicable legal obligations.',
    },
    {title: '7. Your Privacy Rights',
      content: 'Depending on applicable laws, you may have rights to access, correct, or request deletion of your personal information. Contact us to make a privacy-related request.',
    },
    { title: "8. Children's Privacy",
      content: 'HireNGO is not intended for children who are below the minimum age permitted to use the platform under applicable laws.',
    },
    { title: '9. Changes to This Policy',
      content: 'We may update this Privacy Policy from time to time. Any revised version will be published on this page.',
    },
    { title: '10. Contact Us',
      content: 'For questions or requests relating to this Privacy Policy, contact us at [Insert Official Contact Email].',
    },
  ]
  return (
   <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900"> Privacy Policy </h1>
          <p className="mt-3 text-gray-600">Your privacy matters to us.</p>
          <p className="mt-2 text-sm text-gray-500"> Last updated: [Add Publication Date] </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <p className="mb-8 leading-7 text-gray-600">
            This Privacy Policy explains how information may be
            collected, used, and handled when you access the HireNGO
            platform.</p>
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-gray-900">{section.title}</h2>
                <p className="leading-7 text-gray-600">{section.content} </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default Privacy