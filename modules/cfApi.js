const CFAPI = {

  async getUpcomingContests() {
    const res = await fetch("https://codeforces.com/api/contest.list");
    const data = await res.json();

    return data.result.filter(c => c.phase === "BEFORE");
  },

  async getUserSubmissions(handle) {
    const res = await fetch(
      `https://codeforces.com/api/user.status?handle=${handle}`
    );
    const data = await res.json();
    return data.result;
  }
};
