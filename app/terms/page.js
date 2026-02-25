export const metadata = {
  title: 'Terms of Service | Zentriva Technologies',
  description: 'Terms of Service for Zentriva Technologies - Please read these terms carefully before using our services.',
}

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold">Terms of Service</h1>
            <p className="text-xl text-slate-300 mt-4">Last Updated: January 2025</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using the Zentriva Technologies website and services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
            </p>

            <h2>2. Services Description</h2>
            <p className="text-muted-foreground">
              Zentriva Technologies provides AI development, custom software development, SaaS development, and mobile app development services. The specific scope, deliverables, timeline, and pricing for each project are defined in individual project agreements.
            </p>

            <h2>3. Client Responsibilities</h2>
            <p className="text-muted-foreground">
              Clients are responsible for:
            </p>
            <ul className="text-muted-foreground">
              <li>Providing accurate project requirements and necessary access to systems/data</li>
              <li>Timely feedback and approvals during development phases</li>
              <li>Payment according to agreed terms and schedule</li>
              <li>Compliance with applicable laws and regulations in their use of delivered software</li>
            </ul>

            <h2>4. Intellectual Property</h2>
            <p className="text-muted-foreground">
              Upon full payment, clients receive ownership rights to the custom code developed specifically for their project. Zentriva retains rights to: (a) pre-existing code, libraries, and frameworks; (b) general methodologies and processes; (c) knowledge and experience gained.
            </p>

            <h2>5. Confidentiality</h2>
            <p className="text-muted-foreground">
              Both parties agree to maintain confidentiality of proprietary information shared during the project. Zentriva will not disclose client information without consent, except as required by law.
            </p>

            <h2>6. Payment Terms</h2>
            <p className="text-muted-foreground">
              Payment terms are specified in individual project agreements. Typically, projects require: (a) 30-50% upfront payment; (b) milestone-based payments during development; (c) final payment upon project completion. Late payments may incur interest charges.
            </p>

            <h2>7. Project Timeline</h2>
            <p className="text-muted-foreground">
              Estimated timelines are provided in good faith but are not guarantees. Delays caused by client feedback delays, scope changes, or force majeure events may extend project duration.
            </p>

            <h2>8. Warranties and Disclaimers</h2>
            <p className="text-muted-foreground">
              Zentriva warrants that services will be performed in a professional manner consistent with industry standards. However, software is provided "as is" without warranties of any kind. We do not guarantee that software will be error-free or uninterrupted.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              Zentriva's liability is limited to the amount paid by the client for the specific project. We are not liable for indirect, incidental, consequential, or punitive damages.
            </p>

            <h2>10. Support and Maintenance</h2>
            <p className="text-muted-foreground">
              Post-launch support and maintenance services are available under separate agreements. Bug fixes during warranty period (typically 30-90 days) are included in the project cost.
            </p>

            <h2>11. Termination</h2>
            <p className="text-muted-foreground">
              Either party may terminate the agreement with written notice. Upon termination, client is responsible for payment for work completed up to the termination date. Zentriva will deliver all completed work and source code upon receiving outstanding payments.
            </p>

            <h2>12. Governing Law</h2>
            <p className="text-muted-foreground">
              These terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of courts in India.
            </p>

            <h2>13. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Continued use of our services constitutes acceptance of modified terms.
            </p>

            <h2>14. Contact Information</h2>
            <p className="text-muted-foreground">
              For questions about these Terms of Service, please contact us at:
            </p>
            <p className="text-muted-foreground">
              Email: <a href="mailto:legal@zentriva.com" className="text-blue-600 hover:underline">legal@zentriva.com</a><br />
              Zentriva Technologies<br />
              India
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}