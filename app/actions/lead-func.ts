'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
// import { serviceMap } from "@/utils/serviceMap"

 const serviceMap = {
  PVC: { service: "PLUMBING", subservice: "Plumbing Visiting Charge", amt: 2000 },
  PSR: { service: "PLUMBING", subservice: "Plumbing Service Repair", amt: 2000 },
  WLR: { service: "PLUMBING", subservice: "Water Leakage Repair", amt: 2000 },
  WS:  { service: "ELECTRIC", subservice: "Wiring Service", amt: 800 },
  ES:  { service: "ELECTRIC", subservice: "Electrical Service", amt: 1000 },
  ER:  { service: "ELECTRIC", subservice: "Electrical Repair", amt: 400 },
  WCFDC: { service: "CLEANING", subservice: "Washroom Full Deep Cleaning", amt: 4000 },
  WCLC:  { service: "CLEANING", subservice: "Washroom Light Cleaning", amt: 2000 },
  "1BHK": { service: "CLEANING", subservice: "1BHK Full Deep Cleaning", amt: 3000 },
  "2BHK": { service: "CLEANING", subservice: "2BHK Full Deep Cleaning", amt: 6000 },
  CWS: { service: "CAR WASH", subservice: "Car Wash Service", amt: 7000 },
  CIS: { service: "CAR WASH", subservice: "Car Interior Service", amt: 9000 },
  CD:  { service: "CAR WASH", subservice: "Car Detailing", amt: 1300 },
} as const;

export type ServiceCode = keyof typeof serviceMap;


enum SourcePlatform {
  WATTSAPP = "WATTSAPP",
  B_P = "B_P",
  CALLCENTER = "CALLCENTER",
  OTHER = "OTHER"
}

enum LeadStatus {
  INVALID = "INVALID",
  VALID = "VALID",
  CALLBACK = "CALLBACK",
  ENQUIRY = "ENQUIRY"
}

export async function createLead(data: any) {
  try {
    const orderData = (data.orders || []).map((order: any) => {
      const details = serviceMap[order.code as keyof typeof serviceMap]
      if (!details) throw new Error(`Invalid service code: ${order.code}`)

      return {
        service: details.service,
        subservice: details.subservice,
        revenue: details.amt,
        status: order.status || "PENDING", // default status
        date: new Date(order.date),
      }
    })

    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        pincode: data.pincode,
        lead_status: LeadStatus[data.lead_status as keyof typeof LeadStatus],
        source: SourcePlatform[data.sourceOfLead as keyof typeof SourcePlatform],
        comments: data.comments || "",
        orders: {
          create: orderData,
        },
      },
      include: {
        orders: true,
      },
    })

    revalidatePath('/leads')

    return {
      success: true,
      data: lead,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}


export async function getLeads(){

    const leads=await prisma.lead.findMany({include:{orders:true}})

    return leads
}