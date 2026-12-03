import { useState, type FormEvent } from 'react';
import axios from 'axios';
import {
  Alert,
  Button,
  Checkbox,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import patientService from '../../services/patients';
import type { Diagnosis, Entry, HealthCheckRating, NewEntry } from '../../types';

type EntryType = NewEntry['type'];

const entryTypes: EntryType[] = ['Hospital', 'OccupationalHealthcare', 'HealthCheck'];

const isEntryType = (value: string): value is EntryType => entryTypes.includes(value as EntryType);

const isHealthCheckRating = (value: number): value is HealthCheckRating =>
  value === 0 || value === 1 || value === 2 || value === 3;

const PatientEntryForm = ({ patientId, diagnoses, onEntryAdded, onClose }: {
  patientId: string;
  diagnoses: Diagnosis[];
  onEntryAdded: (entry: Entry) => void;
  onClose: () => void;
}) => {
  const [type, setType] = useState<EntryType>('HealthCheck');
  const [date, setDate] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [description, setDescription] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');
  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(0);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!date || !specialist || !description) {
      setError('Date, specialist, and description are required.');
      return;
    }

    let newEntry: NewEntry;
    switch (type) {
      case 'Hospital':
        if (!dischargeDate || !dischargeCriteria) {
          setError('Discharge date and criteria are required for a hospital entry.');
          return;
        }
        newEntry = {
          type, date, specialist, description,
          diagnosisCodes,
          discharge: { date: dischargeDate, criteria: dischargeCriteria },
        };
        break;
      case 'OccupationalHealthcare':
        if (!employerName) {
          setError('Employer name is required for an occupational healthcare entry.');
          return;
        }
        newEntry = {
          type, date, specialist, description,
          diagnosisCodes,
          employerName,
          ...(sickLeaveStart && sickLeaveEnd
            ? { sickLeave: { startDate: sickLeaveStart, endDate: sickLeaveEnd } }
            : {}),
        };
        break;
      case 'HealthCheck':
        newEntry = {
          type, date, specialist, description,
          diagnosisCodes,
          healthCheckRating,
        };
        break;
    }

    try {
      const addedEntry = await patientService.addEntry(patientId, newEntry);
      onEntryAdded(addedEntry);
      onClose();
      setDate('');
      setSpecialist('');
      setDescription('');
      setDiagnosisCodes([]);
    } catch (requestError: unknown) {
      if (axios.isAxiosError<{ error?: string }>(requestError)) {
        setError(requestError.response?.data.error ?? 'Could not add the entry.');
      } else {
        setError('Could not add the entry.');
      }
    }
  };

  return (
    <>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper component="form" onSubmit={handleSubmit} variant="outlined" elevation={3} sx={{ p: 2, mb: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h5">Add new entry</Typography>
        <FormControl fullWidth>
          <InputLabel id="entry-type-label">Entry type</InputLabel>
          <Select
            labelId="entry-type-label"
            value={type}
            label="Entry type"
            onChange={(event) => {
              if (isEntryType(event.target.value)) {
                setType(event.target.value);
              }
            }}
          >
            {entryTypes.map((entryType) => (
              <MenuItem key={entryType} value={entryType}>{entryType}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} InputLabelProps={{ shrink: true }} required />
        <TextField label="Specialist" value={specialist} onChange={(event) => setSpecialist(event.target.value)} required />
        <TextField label="Description" value={description} onChange={(event) => setDescription(event.target.value)} multiline required />
        <FormControl fullWidth>
          <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
          <Select
            labelId="diagnosis-codes-label"
            multiple
            value={diagnosisCodes}
            label="Diagnosis codes"
            renderValue={(selected) => selected.join(', ')}
            onChange={(event) => {
              const value = event.target.value;
              setDiagnosisCodes(typeof value === 'string' ? value.split(',') : value);
            }}
          >
            {diagnoses.map((diagnosis) => (
              <MenuItem key={diagnosis.code} value={diagnosis.code}>
                <Checkbox checked={diagnosisCodes.includes(diagnosis.code)} />
                <ListItemText primary={`${diagnosis.code} - ${diagnosis.name}`} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {type === 'Hospital' && (
          <>
            <TextField label="Discharge date" type="date" value={dischargeDate} onChange={(event) => setDischargeDate(event.target.value)} InputLabelProps={{ shrink: true }} required />
            <TextField label="Discharge criteria" value={dischargeCriteria} onChange={(event) => setDischargeCriteria(event.target.value)} required />
          </>
        )}

        {type === 'OccupationalHealthcare' && (
          <>
            <TextField label="Employer name" value={employerName} onChange={(event) => setEmployerName(event.target.value)} required />
            <TextField label="Sick leave start" type="date" value={sickLeaveStart} onChange={(event) => setSickLeaveStart(event.target.value)} InputLabelProps={{ shrink: true }} />
            <TextField label="Sick leave end" type="date" value={sickLeaveEnd} onChange={(event) => setSickLeaveEnd(event.target.value)} InputLabelProps={{ shrink: true }} />
          </>
        )}

        {type === 'HealthCheck' && (
          <FormControl fullWidth required>
            <InputLabel id="health-rating-label">Health check rating</InputLabel>
            <Select
              labelId="health-rating-label"
              value={healthCheckRating}
              label="Health check rating"
              onChange={(event) => {
                const rating = Number(event.target.value);
                if (isHealthCheckRating(rating)) {
                  setHealthCheckRating(rating);
                }
              }}
            >
              <MenuItem value={0}>Healthy</MenuItem>
              <MenuItem value={1}>Low risk</MenuItem>
              <MenuItem value={2}>High risk</MenuItem>
              <MenuItem value={3}>Critical risk</MenuItem>
            </Select>
          </FormControl>
        )}

          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained">Add</Button>
            <Button type="button" variant="outlined" onClick={onClose}>Close</Button>
          </Stack>
        </Stack>
      </Paper>
    </>
  );
};

export default PatientEntryForm;