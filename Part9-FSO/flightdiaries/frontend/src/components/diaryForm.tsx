import {useState} from 'react';
import diaryService from '../services/diaries';
import {
  Visibility as VisibilityOptions,
  VisibilitySchema,
  Weather as WeatherOptions,
  WeatherSchema,
  type Visibility,
  type Weather,
  type NewDiaryEntry,
} from '../types';

const DiaryForm = () => {
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather | ''>('');
  const [visibility, setVisibility] = useState<Visibility | ''>('');
  const [comment, setComment] = useState('');

    const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!date || !weather || !visibility) {
      return;
    }

    const newEntry: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment
    };
    diaryService.create(newEntry)
      .then((data) => {
        console.log(data);
      });

  }
    return (
    <form onSubmit={handleSubmit}>
        <div>
            date
            <input
                type="date"
                value={date}
                onChange={({ target }) => setDate(target.value)}
            />
        </div>
        <div>
            weather
            {Object.values(WeatherOptions).map((weatherOption) => (
              <label key={weatherOption}>
                <input
                  type="radio"
                  name="weather"
                  value={weatherOption}
                  checked={weather === weatherOption}
                  onChange={({ target }) => {
                    const result = WeatherSchema.safeParse(target.value);
                    setWeather(result.success ? result.data : '');
                  }}
                />
                {weatherOption}
              </label>
            ))}
        </div>
        <div>
            visibility
            {Object.values(VisibilityOptions).map((visibilityOption) => (
              <label key={visibilityOption}>
                <input
                  type="radio"
                  name="visibility"
                  value={visibilityOption}
                  checked={visibility === visibilityOption}
                  onChange={({ target }) => {
                    const result = VisibilitySchema.safeParse(target.value);
                    setVisibility(result.success ? result.data : '');
                  }}
                />
                {visibilityOption}
              </label>
            ))}
        </div>
        <div>
            comment
            <input
                type="text"
                value={comment}
                onChange={({ target }) => setComment(target.value)}
            />
        </div>
        <button type="submit">add</button>
    </form>
  )
}

export default DiaryForm;