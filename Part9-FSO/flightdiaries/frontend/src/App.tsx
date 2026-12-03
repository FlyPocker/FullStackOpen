import { useState, useEffect } from 'react';
import diaryService from './services/diaries';
import type { NonSensitiveDiaryEntry } from './types';
import DiaryForm from './components/diaryForm';

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    diaryService.getAll().then((data) => setDiaries(data));
  }, []);

  console.log(diaries);
  return (
    <div>
      {diaries.map((diary) => (
        <div key={diary.id}>
          <p>{diary.date} {diary.weather} {diary.visibility}</p>
        </div>
      ))}
      <DiaryForm />
    </div>
  )
};

export default App;