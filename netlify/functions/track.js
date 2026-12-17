exports.handler = async function(event) {
  const container = event.path.split("/").pop();
  const url = `https://container-inventory-web-48705880498.asia-east1.run.app/api/v1/tracking/containers/${container}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        // Authorization: "Bearer qz1ENKqKfnXh-9DdzUh-3d5SUbOgi-7pv0JjlgEoSY8",
        "x-api-key": "qz1ENKqKfnXh-9DdzUh-3d5SUbOgi-7pv0JjlgEoSY8",
      },
    });

    const data = await response.json();
    return {
      statusCode: response.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error" }),
    };
  }
};
