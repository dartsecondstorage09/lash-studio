const policies = [
  [
    "Deposits",
    "A non-refundable deposit reserves your appointment and is applied to your service total.",
  ],
  [
    "Booking Etiquette",
    "Please give 24 hours’ notice so your appointment can be offered to someone else. Late cancellations incur a 50% service fee.",
  ],
  [
    "Grace Period",
    "Arrive on time! A 10-minute grace period is offered for late arrivals. Otherwise, your appointment will be cancelled and the full service fee will be charged.",
  ],
  [
    "Aftercare",
    "Come with clean lashes, skip oil-based products, and let your new set have its moment. A $10 fee is issued otherwise.",
  ],
];

function Policies() {
  return (
    <section className="policies" id="policies">
      <div>
        <p className="eyebrow">THE FINE PRINT</p>
        <h2>
          Kind to you.
          <br />
          <em>Clear for all.</em>
        </h2>
      </div>
      <div>
        {policies.map(([title, text], index) => (
          <details open={index === 0} key={title}>
            <summary>
              {title}
              <b>+</b>
            </summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export default Policies;