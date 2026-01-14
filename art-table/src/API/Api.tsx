export async function Api(page: number) {
  const res = await fetch(
    `https://api.artic.edu/api/v1/artworks?page=${page}`
  );

  const json = await res.json();

  return {
    data: json.data,
    totalRecords: json.pagination.total
  };
}
