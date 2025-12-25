import { HeaderContentContainer } from "@/app/types";
import RegisterClinic from "@/components/form/clinic/register"

const temp = () => {
  console.log('Temp Function')
}

export const doctorPageHeader: HeaderContentContainer = {
  title: 'Doctors Page',
  description: 'Manage doctors of your clinic',
  actions: [
    { name: 'Doctor Button', method: temp }
  ],
  dialog: [
    {
      title: 'Create doctor to your clinic',
      description: 'Create or edit your doctor',
      component: RegisterClinic,
      buttonTitle: 'Doctor'
    }
  ],
}

export const clinicPageHeader: HeaderContentContainer = {
  title: 'Clinic Page',
  description: 'Description for page',
  actions: [
    { name: 'Clinic Button', method: temp }, { name: 'Filter', method: temp }
  ],
  dialog: [
    {
      title: 'Create a clinic',
      description: 'Create or edit your clinic',
      component: RegisterClinic,
      buttonTitle: 'Clinic'
    }
  ],
}

export const dataProvider = { doctor: { ...doctorPageHeader }, clinic: { ...clinicPageHeader } }
console.log('Data Provider: ', dataProvider)