import { z } from 'zod';
import type { NewEntry, NewPatient } from './types.ts';
import { Gender } from './types.ts';

const newEntryBaseSchema = {
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional(),
};

const newEntrySchema = z.discriminatedUnion('type', [
  z.object({
    ...newEntryBaseSchema,
    type: z.literal('Hospital'),
    discharge: z.object({
      date: z.iso.date(),
      criteria: z.string(),
    }),
  }),
  z.object({
    ...newEntryBaseSchema,
    type: z.literal('OccupationalHealthcare'),
    employerName: z.string(),
    sickLeave: z.object({
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }).optional(),
  }),
  z.object({
    ...newEntryBaseSchema,
    type: z.literal('HealthCheck'),
    healthCheckRating: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
    ]),
  }),
]);

const newPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  ssn: z.string(),
  gender: z.enum([Gender.Male, Gender.Female, Gender.Other], {
    error: 'Incorrect or missing gender',
  }),
  occupation: z.string(),
  entries: z.array(newEntrySchema).optional().default([]),
});

export const parseNewPatient = (object: unknown): NewPatient => {
  const result = newPatientSchema.safeParse(object);
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? 'Incorrect or missing data');
  }

  return result.data;
};

export const parseNewEntry = (object: unknown): NewEntry => {
  const result = newEntrySchema.safeParse(object);
  if (!result.success) {
    throw new Error(result.error.issues[0]?.message ?? 'Incorrect or missing entry data');
  }

  return result.data;
};