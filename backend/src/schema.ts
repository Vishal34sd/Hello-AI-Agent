import {z} from "zod";


export const askResultSchema = z.object({
    summary : z.string().min(1).max(1000),
    confidence : z.number().min(0).max(1)

});

export type AskResult = z.infer<typeof askResultSchema>;