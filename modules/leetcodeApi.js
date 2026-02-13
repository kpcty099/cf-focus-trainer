async function getLeetCodeStats(username) {
  const query = {
    query: `
    query {
      matchedUser(username: "${username}") {
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
    `
  };

  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    body: JSON.stringify(query),
    headers: { "Content-Type": "application/json" }
  });

  return res.json();
}
