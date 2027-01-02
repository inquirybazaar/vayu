import React from 'react'
import Wastewater from './wastewater'

export const metadata = {
  title: "Wastewater Engineering Services | EutAir Equipments LLP",
  description:
    "Explore wastewater engineering services including ETP, STP, ZLD, packaged treatment plants, filtration and water reuse solutions by EutAir Equipments LLP.",
  alternates: {
    canonical: "services/wastewater-engineering",
  },
};


function page() {
  return (
  <Wastewater/>
  )
}

export default page