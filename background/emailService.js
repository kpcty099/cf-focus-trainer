const EmailService = {

  async sendContestReminder(contest) {
    await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: "SERVICE_ID",
        template_id: "TEMPLATE_ID",
        user_id: "USER_ID",
        template_params: {
          contest_name: contest.name
        }
      })
    });
  }
};
