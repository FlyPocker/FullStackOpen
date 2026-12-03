import { useQuery } from "@apollo/client/react";
import { ALL_BOOKS, ME } from "../queries.js";

const Recommended = (props) => {
  const {
    loading: meLoading,
    error: meError,
    data: meData,
  } = useQuery(ME);
  const favoriteGenre = meData?.me?.favoriteGenre || null;
  const {
    loading: booksLoading,
    error: booksError,
    data: booksData,
  } = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre || null },
    skip: meLoading || !favoriteGenre,
  });

  if (!props.show) {
    return null;
  }

  return (
    <div>
      <h2>recommendations</h2>
      <p>books in your favorite genre</p>
      {favoriteGenre ? (
        <p>
          in genre <span>{favoriteGenre}</span>
        </p>
      ) : null}

      {meLoading || booksLoading ? <p>Loading...</p> : null}
      {meError || booksError ? (
        <p role="alert">Error: {(meError || booksError).message}</p>
      ) : null}
      {!meLoading && !meError && !favoriteGenre ? (
        <p>No favorite genre selected.</p>
      ) : null}

      {!meLoading && !meError && favoriteGenre && !booksError ? <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {(booksData?.filteredBooks || []).map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table> : null}
    </div>
  );
};

export default Recommended;
