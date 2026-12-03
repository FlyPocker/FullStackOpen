import axios from "axios";
import type { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from "../types";

const baseUrl = "http://localhost:3000/api/diaries";

const getAll = () => {
    return axios
    .get<NonSensitiveDiaryEntry[]>(baseUrl)
        .then((response) => response.data);
}

const create = (newEntry: NewDiaryEntry) => {
    return axios
    .post<DiaryEntry>(baseUrl, newEntry)
        .then((response) => response.data);
}

export default { getAll, create };