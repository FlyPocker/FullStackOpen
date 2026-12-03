
import {
    Favorite,
    LocalHospital,
    Work,
} from '@mui/icons-material';
import {
    List,
    ListItem,
    ListItemText,
    Paper,
    Stack,
    Typography,
} from '@mui/material';
import type { Diagnosis, Entry } from '../../types';

const PatientEntryDetails = ({ entry, diagnoses }: { entry: Entry; diagnoses: Diagnosis[] }) => {
    const diagnosisList = entry.diagnosisCodes && (
        <List dense disablePadding>
            {entry.diagnosisCodes.map((code) => {
                const diagnosis = diagnoses.find((item) => item.code === code);
                return diagnosis ? (
                    <ListItem key={code} disableGutters>
                        <ListItemText primary={`${diagnosis.name} (${code})`} />
                    </ListItem>
                ) : null;
            })}
        </List>
    );

    switch (entry.type) {
        case 'Hospital':
            return (
                <Paper variant="outlined" elevation={3} sx={{ p: 2, mb: 2 }}>
                    <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <LocalHospital color="error" />
                            <Typography variant="h6">Hospital</Typography>
                        </Stack>
                        <Typography>{entry.date} - {entry.description}</Typography>
                        <Typography variant="body2">
                            Discharge: {entry.discharge.date} - {entry.discharge.criteria}
                        </Typography>
                        {diagnosisList}
                        <Typography variant="body2" color="text.secondary">
                            Diagnosed by: {entry.specialist}
                        </Typography>
                    </Stack>
                </Paper>
            );
        case 'OccupationalHealthcare':
            return (
                <Paper variant="outlined" elevation={3} sx={{ p: 2, mb: 2 }}>
                    <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Work color="primary" />
                            <Typography variant="h6">Occupational Healthcare</Typography>
                        </Stack>
                        <Typography>{entry.date} - {entry.description}</Typography>
                        <Typography variant="body2">Employer: {entry.employerName}</Typography>
                        {entry.sickLeave && (
                            <Typography variant="body2">
                                Sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}
                            </Typography>
                        )}
                        {diagnosisList}
                        <Typography variant="body2" color="text.secondary">
                            Diagnosed by: {entry.specialist}
                        </Typography>
                    </Stack>
                </Paper>
            );
        case 'HealthCheck':
            return (
                <Paper variant="outlined" elevation={3} sx={{ p: 2, mb: 2 }}>
                    <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Favorite color="success" />
                            <Typography variant="h6">Health Check</Typography>
                        </Stack>
                        <Typography>{entry.date} - {entry.description}</Typography>
                        <Typography variant="body2">Health rating: {entry.healthCheckRating}</Typography>
                        {diagnosisList}
                        <Typography variant="body2" color="text.secondary">
                            Diagnosed by: {entry.specialist}
                        </Typography>
                    </Stack>
                </Paper>
            );
    }
};

export default PatientEntryDetails;