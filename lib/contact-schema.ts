import {z} from 'zod';
export const contactSchema=z.object({
 name:z.string().trim().min(2).max(120),
 email:z.email().max(254),
 mobile:z.string().trim().regex(/^\+?[0-9 ()-]{10,20}$/),
 organisation:z.string().max(160).optional(),
 country:z.string().max(100).optional(),
 preferredLanguage:z.enum(['en','te','hi']),
 area:z.string().max(40).optional(),
 message:z.string().trim().min(20).max(2000),
 consent:z.union([z.literal('on'),z.literal(true)]),website:z.string().optional(),
 locale:z.enum(['en','te','hi']),
 ['cf-turnstile-response']:z.string().optional()
});
