import { HeaderContentContainer } from "@/app/types";


const temp = () => {
  console.log('Temp Function')
}

export const doctorPageHeader: HeaderContentContainer = {
  title: 'Doctors Page',
  description: 'Description for page',
  actions: [
    { name: 'Doctor Button', method: temp }
  ]
}

export const clinicPageHeader: HeaderContentContainer = {
  title: 'Clinic Page',
  description: 'Description for page',
  actions: [
    { name: 'Clinic Button', method: temp }, { name: 'Filter', method: temp }
  ]
}