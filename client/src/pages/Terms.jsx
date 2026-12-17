import React from 'react'
const Terms = () => {
  const sections = [
    { title: '1. Acceptance of Terms',
      content: 'By accessing or using HireNGO, you agree to follow these Terms of Service. If you do not agree, please do not use the platform.',
    },
    { title: '2. Use of the Platform',
      content: 'HireNGO aims to connect individuals with NGOs and social organizations offering meaningful opportunities. Users must provide accurate information and use the platform only for lawful purposes.',
    },
    { title: '3. User Responsibilities',
      content: 'Users are responsible for maintaining the accuracy of the information they submit and for keeping their account credentials confidential. Users must not impersonate others or submit misleading information.',
    },
    { title: '4. NGO and Job Information',
      content: 'Organizations are responsible for ensuring that the opportunities and information they publish are accurate, lawful, and not misleading.',
    },
    { title: '5. Prohibited Activities',
      content: 'Users must not misuse the platform, attempt unauthorized access, distribute harmful content, or interfere with the operation and security of HireNGO.',
    },
    {title: '6. Third-Party Links',
      content: 'The platform may contain links to third-party websites. HireNGO is not responsible for their content, policies, or services.',
    },
    { title: '7. Limitation of Liability',
      content: 'HireNGO is provided on an availability basis. To the extent permitted by applicable law, we are not responsible for losses arising from the use of the platform or interactions between users and organizations.',
    },
    {title: '8. Changes to These Terms',
      content: 'We may update these Terms of Service when necessary. Updated terms will be published on this page.',
    },
    { title: '9. Contact Information',
      content: 'For questions regarding these terms, contact us at [Insert Official Contact Email].',
    },
  ]
  return (
   <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900"> Terms of Service</h1>
          <p className="mt-3 text-gray-600"> Please read these terms before using HireNGO.</p>
          <p className="mt-2 text-sm text-gray-500">Last updated: [Add Publication Date]</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <p className="mb-8 leading-7 text-gray-600">
            These Terms of Service explain the conditions for
            accessing and using the HireNGO platform.
          </p>
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-gray-900"> {section.title} </h2>
                <p className="leading-7 text-gray-600">{section.content}  </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default Terms