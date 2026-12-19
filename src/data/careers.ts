export interface JobVacancy {
  id: string;
  title: string;
  location: string;
  status: string;
  isActive: boolean;
  responsibilities: string[];
  requirements: string[];
  interviewDetails: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappMessage: string;
}

export const RECRUITMENT_CONTACT = {
  phone: '+917708818088',
  display: '77088 18088',
  whatsapp: '917708818088',
  whatsappMessage:
    'Hi, I am interested in the Junior Accountant position at Aakash Associates. I would like to apply and share my resume.',
};

export const JOB_VACANCIES: JobVacancy[] = [
  {
    id: 'junior-accountant',
    title: 'Junior Accountant',
    location: 'Ambattur, Chennai',
    status: 'Currently Hiring',
    isActive: true,
    responsibilities: [
      'Visit client offices in and around Chennai.',
      'Update and maintain accounting records.',
      "Work using a company-provided laptop or the client's computer.",
    ],
    requirements: [
      'Basic accounting knowledge.',
      'Own two-wheeler is mandatory.',
      'Willingness to travel to client locations.',
    ],
    interviewDetails:
      'Walk-in interviews are welcome. Call us for the interview address and timings.',
    phone: RECRUITMENT_CONTACT.phone,
    phoneDisplay: RECRUITMENT_CONTACT.display,
    whatsappNumber: RECRUITMENT_CONTACT.whatsapp,
    whatsappMessage: RECRUITMENT_CONTACT.whatsappMessage,
  },
];

export const ACTIVE_VACANCIES = JOB_VACANCIES.filter((job) => job.isActive);
