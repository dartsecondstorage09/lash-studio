const policies = [
  [
    "Booking & Deposits",
    [
      "All appointments require a $20 non-refundable deposit to secure your spot.",
      "Deposits go toward your total service cost.",
      "Remaining balance is due day of appointment (card accepted, tips in cash preferred).",
    ],
  ],
  [
    "Cancellation Policy",
    [
      "48 hours notice required to reschedule or cancel.",
      "Cancellations under 48 hours -> deposit forfeited.",
      "No-call/no-shows -> charged 50% of service.",
    ],
  ],
  [
    "Late Policy",
    [
      "10 min grace period",
      "Over 15 minutes late -> appointment must be rescheduled, deposit forfeited.",
      "Late arrival must be rescheduled with a new deposit.",
    ],
  ],
  [
    "Refill Policy",
    [
      "Must have 40% of lashes remaining for it to be considered a fill. Otherwise, it will be booked as a full set.",
      "If you are unsure whether your lashes qualify for a fill, please contact me.",
    ],
  ],
  [
    "Aftercare Responsibility",
    [
      "Clients must follow aftercare instructions to ensure retention.",
      "No refunds if aftercare is not followed.",
    ],
  ],
  [
    "Guest & Child Policy",
    [
      "No extra guests or children allowed in the lash room (safety + focus).",
    ],
  ]
];

function Policies() {
  return (
    <section className="policies" id="policies">
      <div>
        <p className="eyebrow">THE FINE PRINT</p>
        <h2>
          Booking
          <br />
          <em>Policies</em>
        </h2>
      </div>
      <div>
        {policies.map(([title, text], index) => (
          <details key={title}>
            <summary>
              {title}
              <b>+</b>
            </summary>
            <ul>
              {Array.isArray(text) ? (
                text.map((item, i) => <li key={i}>{item}</li>)
              ) : (
                <li>{text}</li>
              )}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
export default Policies;