import { useQuery, useSubscription } from "@apollo/client/react";
import { ALL_BOOKS, BOOK_ADDED } from "../queries.js";
import { useState } from "react";

const Books = (props) => {
  const [filter, setFilter] = useState("");
  const { loading, error, data, refetch } = useQuery(ALL_BOOKS, {
    variables: { genre: filter || null },
  });
  const [notification, setNotification] = useState(null);
  useSubscription(BOOK_ADDED, {
    onData: ({ data: subscriptionData }) => {
      const book = subscriptionData.data?.bookAdded;
      if (!book) return;
      setNotification("New book added");
      refetch();
    },
  });

  if (!props.show) {
    return null;
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return <p>No data available.</p>;

  const books = data.filteredBooks;
  const genres = [
    ...new Set(data.allBooksForGenres.flatMap((book) => book.genres)),
  ];

  return (
    <div>
      <h2>books</h2>
      {notification && <p role="status">{notification}</p>}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {filter && <p>in genre {filter}</p>}
        <button type="button" onClick={() => setFilter("")}>all genres</button>
        {genres.map((genre) => (
          <button key={genre} type="button" onClick={() => setFilter(genre)}>
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Books;
