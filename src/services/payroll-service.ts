import { GeneratePayrollFormValues } from "@/schema/payroll-schema"
import api from "./api"


export const generatePayroll = async (data: GeneratePayrollFormValues ) => {
    const res = await api.post('/payroll/generate/', data)
    return res.data
}